import { BundleAccordion } from "./components/BundleAccordion"
import { ReviewPanel } from "./components/ReviewPanel"
import storeData from "./data/products.json"
import type { Category, Product } from "./types"

function App() {
  const categories = storeData.categories as Category[]
  const products = storeData.products as Product[]

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100">
      <div className="w-full max-w-[1600px] 2xl:max-w-[1800px] mx-auto px-0 md:px-4 xl:px-12 pt-6 md:pt-8 pb-0 md:pb-[49px]">
        <div className="flex flex-col xl:flex-row 2xl:flex-col justify-between gap-0 md:gap-6 xl:gap-[40px]">
          
          {/* Left Column - Builder */}
          <div className="w-full xl:w-[68%] 2xl:w-full shrink-0">
            <div className="mb-4 px-4 md:px-0 text-center md:hidden">
              <h1 className="text-4xl font-bold tracking-tight mb-2">Let's get started!</h1>
            </div>
            
            <BundleAccordion categories={categories} products={products} />
          </div>

          {/* Right Column - Review Panel */}
          <div className="w-full xl:w-[32%] xl:max-w-[500px] 2xl:max-w-full 2xl:w-full shrink-0 relative">
            <ReviewPanel categories={categories} products={products} />
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
