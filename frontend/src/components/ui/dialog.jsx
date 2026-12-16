import * as DialogPrimitive from "@radix-ui/react-dialog";
import { cn } from "../../lib/utils";
export function Dialog(props) { return <DialogPrimitive.Root {...props} />; }
export function DialogTitle({ className, ...props }) { return <DialogPrimitive.Title className={cn("font-serif text-xl text-foreground", className)} {...props} />; }
export function DialogContent({ className, children, ...props }) {
 return <DialogPrimitive.Portal><DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30" /><DialogPrimitive.Content className={cn("dialog-content fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 border border-border bg-background shadow-xl", className)} {...props}>{children}</DialogPrimitive.Content></DialogPrimitive.Portal>;
}
