import * as React from "react"
import { cn } from "@/lib/utils"

// Dependency-free tabs with automatic activation and linked panels
interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: string
  onValueChange?: (value: string) => void
}
const TabsContext = React.createContext<{ id: string; value?: string; onValueChange?: (value: string) => void }>({ id: "" })

const Tabs = React.forwardRef<HTMLDivElement, TabsProps>(({ className, value, onValueChange, children, ...props }, ref) => {
  const id = React.useId()
  const [active, setActive] = React.useState(value)

  React.useEffect(() => {
    if (value !== undefined) setActive(value)
  }, [value])

  const handleValueChange = (v: string) => {
    setActive(v)
    onValueChange?.(v)
  }

  return (
    <TabsContext.Provider value={{ id, value: active, onValueChange: handleValueChange }}>
      <div ref={ref} className={cn("", className)} {...props}>{children}</div>
    </TabsContext.Provider>
  )
})
Tabs.displayName = "Tabs"

const TabsList = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(({ className, ...props }, ref) => (
  <div ref={ref} role="tablist" onKeyDown={(event) => {
    const tabs = Array.from(event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]:not(:disabled)'))
    const current = tabs.findIndex(tab => tab === event.target)
    if (current < 0 || tabs.length === 0) return
    const next = event.key === "Home" ? 0 :
      event.key === "End" ? tabs.length - 1 :
      event.key === "ArrowRight" ? (current + 1) % tabs.length :
      event.key === "ArrowLeft" ? (current + tabs.length - 1) % tabs.length : -1
    if (next < 0) return
    event.preventDefault()
    tabs[next].focus()
    tabs[next].click()
  }} className={cn("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground", className)} {...props} />
))
TabsList.displayName = "TabsList"

const TabsTrigger = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { value: string }>(({ className, value, ...props }, ref) => {
  const ctx = React.useContext(TabsContext)
  const isSelected = ctx.value === value

  return (
    <button
      ref={ref}
      type="button"
      role="tab"
      id={`${ctx.id}-tab-${value}`}
      aria-controls={`${ctx.id}-panel-${value}`}
      tabIndex={isSelected ? 0 : -1}
      aria-selected={isSelected}
      data-state={isSelected ? "active" : "inactive"}
      onClick={() => ctx.onValueChange?.(value)}
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
        isSelected && "bg-background text-foreground shadow-sm",
        className
      )}
      {...props}
    />
  )
})
TabsTrigger.displayName = "TabsTrigger"

const TabsContent = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { value: string }>(({ className, value, ...props }, ref) => {
  const ctx = React.useContext(TabsContext)
  const isSelected = ctx.value === value

  return (
    <div
      ref={ref}
      role="tabpanel"
      id={`${ctx.id}-panel-${value}`}
      aria-labelledby={`${ctx.id}-tab-${value}`}
      tabIndex={isSelected ? 0 : -1}
      hidden={!isSelected}
      data-state={isSelected ? "active" : "inactive"}
      className={cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)}
      {...props}
    />
  )
})
TabsContent.displayName = "TabsContent"

export { Tabs, TabsList, TabsTrigger, TabsContent }
