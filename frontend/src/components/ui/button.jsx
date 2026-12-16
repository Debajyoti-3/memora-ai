import { Slot } from "@radix-ui/react-slot";
import { cva } from "class-variance-authority";
import { cn } from "../../lib/utils";
const variants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0", {
  variants: { variant: { default: "bg-primary text-primary-foreground hover:bg-primary/90", outline: "border border-border bg-background text-foreground hover:bg-secondary", ghost: "text-foreground hover:bg-secondary" }, size: { default: "h-11 px-5", lg: "h-12 px-7", icon: "size-11" } },
  defaultVariants: { variant: "default", size: "default" },
});
export function Button({ className, variant, size, asChild = false, type = "button", ...props }) {
 const Component = asChild ? Slot : "button";
 return <Component type={asChild ? undefined : type} className={cn(variants({ variant, size }), className)} {...props} />;
}

