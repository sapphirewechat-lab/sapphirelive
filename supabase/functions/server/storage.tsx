import { Hono } from 'npm:hono';
import { cors } from 'npm:hono/cors';
import { createClient } from 'jsr:@supabase/supabase-js@2';

const app = new Hono();

// Enable CORS
app.use('*', cors({
  origin: '*',
  allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}));

// Supabase client for storage
const supabase = createClient(
  Deno.env.get('SUPABASE_URL') ?? '',
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? ''
);

// Storage buckets
const BUCKETS = {
  AVATARS: 'make-144dce42-avatars',
  KYC_DOCUMENTS: 'make-144dce42-kyc',
  GIFTS: 'make-144dce42-gifts',
  POSTS: 'make-144dce42-posts',
  THUMBNAILS: 'make-144dce42-thumbnails'
};

// Initialize storage buckets on startup
async function initializeBuckets() {
  try {
    const { data: buckets } = await supabase.storage.listBuckets();
    
    for (const [key, bucketName] of Object.entries(BUCKETS)) {
      const bucketExists = buckets?.some(bucket => bucket.name === bucketName);
      
      if (!bucketExists) {
        console.log(`Creating bucket: ${bucketName}`);
        const { error } = await supabase.storage.createBucket(bucketName, {
          public: key === 'AVATARS' || key === 'GIFTS' || key === 'POSTS' || key === 'THUMBNAILS',
          fileSizeLimit: key === 'KYC_DOCUMENTS' ? 10485760 : 5242880, // 10MB for KYC, 5MB for others
          allowedMimeTypes: key === 'KYC_DOCUMENTS' 
            ? ['image/jpeg', 'image/png', 'application/pdf']
            : ['image/jpeg', 'image/png', 'image/gif', 'image/webp']
        });
        
        if (error) {
          // Ignore "already exists" errors (status 400 or message contains "already exists")
          if (error.message && error.message.toLowerCase().includes('already exists')) {
            console.log(`✓ Bucket already exists: ${bucketName}`);
          } else {
            console.error(`Error creating bucket ${bucketName}:`, error);
          }
        } else {
          console.log(`✓ Bucket created: ${bucketName}`);
        }
      } else {
        console.log(`✓ Bucket exists: ${bucketName}`);
      }
    }
  } catch (error) {
    console.error('Error initializing buckets:', error);
  }
}

// Initialize on startup
initializeBuckets();

/**
 * Upload Avatar
 */
app.post('/avatar/upload', async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string;

    if (!file || !userId) {
      return c.json({ error: 'File and userId are required' }, 400);
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: 'Invalid file type. Only JPEG, PNG, and WebP are allowed' }, 400);
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return c.json({ error: 'File size exceeds 5MB limit' }, 400);
    }

    // Generate unique filename
    const timestamp = Date.now();
    const ext = file.name.split('.').pop();
    const fileName = `${userId}_${timestamp}.${ext}`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(BUCKETS.AVATARS)
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: true
      });

    if (error) {
      console.error('Upload error:', error);
      throw new Error(error.message);
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(BUCKETS.AVATARS)
      .getPublicUrl(fileName);

    return c.json({
      success: true,
      fileName,
      url: urlData.publicUrl,
      size: file.size,
      type: file.type
    });

  } catch (error: any) {
    console.error('Error uploading avatar:', error);
    return c.json({ error: error.message || 'Failed to upload avatar' }, 500);
  }
});

/**
 * Upload KYC Document
 */
app.post('/kyc/upload', async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string;
    const documentType = formData.get('documentType') as string; // 'id_front', 'id_back', 'selfie', etc.

    if (!file || !userId || !documentType) {
      return c.json({ error: 'File, userId, and documentType are required' }, 400);
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: 'Invalid file type. Only JPEG, PNG, and PDF are allowed' }, 400);
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      return c.json({ error: 'File size exceeds 10MB limit' }, 400);
    }

    // Generate unique filename
    const timestamp = Date.now();
    const ext = file.name.split('.').pop();
    const fileName = `${userId}/${documentType}_${timestamp}.${ext}`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    // Upload to Supabase Storage (private bucket)
    const { data, error } = await supabase.storage
      .from(BUCKETS.KYC_DOCUMENTS)
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false
      });

    if (error) {
      console.error('Upload error:', error);
      throw new Error(error.message);
    }

    // Create signed URL (valid for 1 hour)
    const { data: signedUrlData, error: signedError } = await supabase.storage
      .from(BUCKETS.KYC_DOCUMENTS)
      .createSignedUrl(fileName, 3600);

    if (signedError) {
      console.error('Signed URL error:', signedError);
    }

    return c.json({
      success: true,
      fileName,
      signedUrl: signedUrlData?.signedUrl,
      documentType,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString()
    });

  } catch (error: any) {
    console.error('Error uploading KYC document:', error);
    return c.json({ error: error.message || 'Failed to upload KYC document' }, 500);
  }
});

/**
 * Upload Post/Content Image
 */
app.post('/post/upload', async (c) => {
  try {
    const formData = await c.req.formData();
    const file = formData.get('file') as File;
    const userId = formData.get('userId') as string;

    if (!file || !userId) {
      return c.json({ error: 'File and userId are required' }, 400);
    }

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return c.json({ error: 'Invalid file type' }, 400);
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      return c.json({ error: 'File size exceeds 5MB limit' }, 400);
    }

    // Generate unique filename
    const timestamp = Date.now();
    const ext = file.name.split('.').pop();
    const fileName = `${userId}/${timestamp}.${ext}`;

    // Convert File to ArrayBuffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from(BUCKETS.POSTS)
      .upload(fileName, buffer, {
        contentType: file.type,
        upsert: false
      });

    if (error) {
      console.error('Upload error:', error);
      throw new Error(error.message);
    }

    // Get public URL
    const { data: urlData } = supabase.storage
      .from(BUCKETS.POSTS)
      .getPublicUrl(fileName);

    return c.json({
      success: true,
      fileName,
      url: urlData.publicUrl,
      size: file.size,
      type: file.type
    });

  } catch (error: any) {
    console.error('Error uploading post image:', error);
    return c.json({ error: error.message || 'Failed to upload image' }, 500);
  }
});

/**
 * Delete File
 */
app.delete('/file/delete', async (c) => {
  try {
    const { bucket, fileName, userId } = await c.req.json();

    if (!bucket || !fileName || !userId) {
      return c.json({ error: 'Bucket, fileName, and userId are required' }, 400);
    }

    // Verify bucket exists
    const bucketName = BUCKETS[bucket as keyof typeof BUCKETS];
    if (!bucketName) {
      return c.json({ error: 'Invalid bucket' }, 400);
    }

    // Delete file
    const { error } = await supabase.storage
      .from(bucketName)
      .remove([fileName]);

    if (error) {
      console.error('Delete error:', error);
      throw new Error(error.message);
    }

    return c.json({
      success: true,
      message: 'File deleted successfully'
    });

  } catch (error: any) {
    console.error('Error deleting file:', error);
    return c.json({ error: error.message || 'Failed to delete file' }, 500);
  }
});

/**
 * Get Signed URL for private files
 */
app.post('/file/signed-url', async (c) => {
  try {
    const { bucket, fileName, expiresIn } = await c.req.json();

    if (!bucket || !fileName) {
      return c.json({ error: 'Bucket and fileName are required' }, 400);
    }

    const bucketName = BUCKETS[bucket as keyof typeof BUCKETS];
    if (!bucketName) {
      return c.json({ error: 'Invalid bucket' }, 400);
    }

    // Create signed URL (default 1 hour)
    const { data, error } = await supabase.storage
      .from(bucketName)
      .createSignedUrl(fileName, expiresIn || 3600);

    if (error) {
      console.error('Signed URL error:', error);
      throw new Error(error.message);
    }

    return c.json({
      success: true,
      signedUrl: data.signedUrl,
      expiresAt: new Date(Date.now() + (expiresIn || 3600) * 1000).toISOString()
    });

  } catch (error: any) {
    console.error('Error creating signed URL:', error);
    return c.json({ error: error.message || 'Failed to create signed URL' }, 500);
  }
});

/**
 * List User Files
 */
app.get('/files/:userId/:bucket', async (c) => {
  try {
    const userId = c.req.param('userId');
    const bucket = c.req.param('bucket');

    const bucketName = BUCKETS[bucket.toUpperCase() as keyof typeof BUCKETS];
    if (!bucketName) {
      return c.json({ error: 'Invalid bucket' }, 400);
    }

    // List files
    const { data, error } = await supabase.storage
      .from(bucketName)
      .list(userId);

    if (error) {
      console.error('List error:', error);
      throw new Error(error.message);
    }

    // Get URLs for public buckets
    const isPublic = ['AVATARS', 'GIFTS', 'POSTS', 'THUMBNAILS'].includes(bucket.toUpperCase());
    
    const files = data.map(file => {
      const filePath = `${userId}/${file.name}`;
      
      if (isPublic) {
        const { data: urlData } = supabase.storage
          .from(bucketName)
          .getPublicUrl(filePath);
        
        return {
          name: file.name,
          path: filePath,
          url: urlData.publicUrl,
          size: file.metadata?.size,
          createdAt: file.created_at,
          updatedAt: file.updated_at
        };
      }
      
      return {
        name: file.name,
        path: filePath,
        size: file.metadata?.size,
        createdAt: file.created_at,
        updatedAt: file.updated_at
      };
    });

    return c.json({
      success: true,
      files,
      count: files.length
    });

  } catch (error: any) {
    console.error('Error listing files:', error);
    return c.json({ error: error.message || 'Failed to list files' }, 500);
  }
});

/**
 * Get Storage Stats
 */
app.get('/stats/:userId', async (c) => {
  try {
    const userId = c.req.param('userId');

    let totalSize = 0;
    let fileCount = 0;

    // Check all buckets
    for (const bucketName of Object.values(BUCKETS)) {
      const { data, error } = await supabase.storage
        .from(bucketName)
        .list(userId);

      if (!error && data) {
        fileCount += data.length;
        totalSize += data.reduce((sum, file) => sum + (file.metadata?.size || 0), 0);
      }
    }

    return c.json({
      success: true,
      stats: {
        totalFiles: fileCount,
        totalSize,
        totalSizeMB: (totalSize / (1024 * 1024)).toFixed(2),
        buckets: Object.keys(BUCKETS)
      }
    });

  } catch (error: any) {
    console.error('Error getting storage stats:', error);
    return c.json({ error: error.message || 'Failed to get stats' }, 500);
  }
});

/**
 * Health check
 */
app.get('/health', (c) => {
  return c.json({ 
    status: 'ok', 
    service: 'storage',
    buckets: Object.values(BUCKETS)
  });
});

export default app;