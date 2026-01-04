import * as React from "react";

import { cn } from "./utils";

function Input({ className, type, id, autoComplete, ...props }: React.ComponentProps<"input">) {
  // Auto-assign autocomplete based on input type and id if not provided
  const getAutoComplete = () => {
    if (autoComplete !== undefined) return autoComplete;
    
    // Auto-detect based on id or type
    if (type === 'password') return 'current-password';
    if (type === 'email' || id === 'email') return 'email';
    if (type === 'tel' || id === 'mobile' || id?.includes('phone')) return 'tel';
    if (id === 'name' || id?.includes('name')) return 'name';
    
    // For search, chat, messages - turn off autocomplete
    if (props.placeholder?.toLowerCase().includes('search') || 
        props.placeholder?.toLowerCase().includes('message') ||
        props.placeholder?.toLowerCase().includes('chat')) {
      return 'off';
    }
    
    return undefined;
  };

  return (
    <input
      type={type}
      id={id}
      data-slot="input"
      autoComplete={getAutoComplete()}
      className={cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base bg-input-background transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { Input };