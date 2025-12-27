import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:scale-95",
    {
        variants: {
            variant: {
                default:
                    "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/40 hover:-translate-y-0.5 hover:from-blue-600 hover:to-blue-700",
                destructive:
                    "bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/25 hover:shadow-xl hover:shadow-red-500/40 hover:-translate-y-0.5",
                outline:
                    "border-2 border-slate-600 bg-transparent hover:bg-slate-800/50 hover:border-slate-500 hover:text-slate-50 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/20 [.light_&]:border-slate-300 [.light_&]:text-slate-700 [.light_&]:hover:bg-slate-200 [.light_&]:hover:border-slate-400 [.light_&]:hover:text-slate-900",
                secondary:
                    "bg-slate-800 text-slate-50 shadow-lg hover:bg-slate-700 hover:-translate-y-0.5 hover:shadow-xl [.light_&]:bg-slate-200 [.light_&]:text-slate-900 [.light_&]:hover:bg-slate-300",
                ghost:
                    "hover:bg-slate-800/50 hover:text-slate-50 [.light_&]:hover:bg-slate-100 [.light_&]:hover:text-slate-900",
                link:
                    "text-blue-400 underline-offset-4 hover:underline hover:text-blue-300",
            },
            size: {
                default: "h-10 px-5 py-2",
                sm: "h-8 rounded-md px-4 text-xs",
                lg: "h-12 rounded-xl px-8 text-base font-semibold",
                icon: "h-10 w-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
