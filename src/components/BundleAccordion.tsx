import { useBundleStore } from "../hooks/useBundleStore"
import { ProductCard } from "./ProductCard"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion"
import { Button } from "./ui/button"
import type { Category, Product } from "../types"
import { ShieldCheck, Video, Box, CreditCard } from "lucide-react"

interface BundleAccordionProps {
  categories: Category[]
  products: Product[]
}

const CategoryIcon = ({ id }: { id: string }) => {
  switch (id) {
    case "cameras":
      return <Video className="w-5 h-5 text-gray-500 mr-2" />
    case "plan":
      return <ShieldCheck className="w-5 h-5 text-gray-500 mr-2" />
    case "sensors":
      return <Box className="w-5 h-5 text-gray-500 mr-2" />
    case "protection":
      return <CreditCard className="w-5 h-5 text-gray-500 mr-2" />
    default:
      return <Box className="w-5 h-5 text-gray-500 mr-2" />
  }
}

export function BundleAccordion({ categories, products }: BundleAccordionProps) {
  const { activeStep, setActiveStep, items } = useBundleStore()

  const handleValueChange = (value: string) => {
    if (value) {
      setActiveStep(parseInt(value, 10))
    } else {
      setActiveStep(0)
    }
  }

  return (
    <Accordion
      type="single"
      collapsible
      value={activeStep === 0 ? "" : activeStep.toString()}
      onValueChange={handleValueChange}
      className="w-full flex flex-col"
    >
      {categories.map((category, index) => {
        const categoryProducts = products.filter((p) => p.categoryId === category.id)
        
        // Let's use distinct product variants count as "X selected" or total quantity?
        
        // Let's use distinct product variants count as "X selected" or total quantity?
        // In the screenshot, "Choose your cameras" has "2 selected".
        // Let's assume it's total distinct variants or total quantity. I'll use quantity for now, wait, the requirement: "The selected count represents the number of distinct selected products in that section."
        // Oh! "distinct selected products".
        const distinctSelected = new Set(
          items
            .filter((item) => {
              const prod = products.find((p) => p.id === item.productId)
              return prod?.categoryId === category.id && item.quantity > 0
            })
            .map((item) => item.productId)
        ).size

        const isLastStep = index === categories.length - 1
        const isActive = activeStep === category.step

        return (
          <AccordionItem
            key={category.id}
            value={category.step.toString()}
            className={`px-0 transition-all ${
              isActive 
                ? "bg-[#EDF4FF] rounded-none md:rounded-2xl mb-4 border-transparent" 
                : "border-b bg-transparent"
            }`}
          >
            <div className="px-4 lg:px-6 pt-3 pb-3 bg-transparent flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-gray-500 border-b border-black">
              STEP {category.step} OF 4
            </div>
            <AccordionTrigger className="px-4 lg:px-6 py-3 bg-transparent hover:no-underline border-b border-black data-[state=open]:border-none">
              <div className="flex items-center w-full">
                <CategoryIcon id={category.id} />
                <span className="font-semibold text-lg">{category.title}</span>
                {distinctSelected > 0 && (
                  <span className="ml-auto mr-4 text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-1 rounded-full">
                    {distinctSelected} selected
                  </span>
                )}
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-4 lg:px-6 py-4 sm:py-6 bg-transparent">
              <div className="flex flex-wrap justify-center gap-4 items-stretch">
                {categoryProducts.map((product) => (
                  <div key={product.id} className="w-full lg:w-[calc(50%-0.5rem)] 2xl:w-[calc(20%-0.8rem)] flex">
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
              {!isLastStep && (
                <div className="mt-8 flex justify-center">
                  <Button
                    variant="outline"
                    className="border-indigo-600 text-indigo-600 hover:bg-indigo-50 rounded-full px-8"
                    onClick={() => setActiveStep(category.step + 1)}
                  >
                    Next: {categories[index + 1]?.title}
                  </Button>
                </div>
              )}
            </AccordionContent>
          </AccordionItem>
        )
      })}
    </Accordion>
  )
}
