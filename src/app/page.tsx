import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="border-b">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold">
            MyBusiness
          </Link>
          <nav className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="container mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl font-bold tracking-tight mb-6">
            Your Business,{" "}
            <span className="text-primary">Your Platform</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Create and manage your professional website, online store, and business management system
            from a single admin portal. No coding required.
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/login">
              <Button size="lg" className="text-base">
                Sign In to Your Business
              </Button>
            </Link>
          </div>
          <div className="mt-4">
            <Link href="/login?role=super_admin" className="text-sm text-muted-foreground hover:text-primary transition-colors">
              Super Admin Access
            </Link>
          </div>
        </section>

        <section className="border-t py-16">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12">For Every Type of Business</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {[
                "Restaurant", "E-Commerce", "Retail Store", "Café",
                "Service Business", "Facebook Seller", "Bakery", "Grocery",
              ].map((type) => (
                <div key={type} className="border rounded-lg p-4 text-center hover:border-primary transition-colors">
                  <p className="font-medium">{type}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t py-16 bg-muted/50">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-12">Everything You Need</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                { title: "Website Builder", desc: "Drag-and-drop page builder, custom themes, and full branding control" },
                { title: "Business Management", desc: "Products, orders, customers, inventory, staff — all in one place" },
                { title: "Multi-Channel Sales", desc: "Sell online, in-store, on Facebook, and more from one platform" },
              ].map((feature) => (
                <div key={feature.title} className="text-left">
                  <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} MyBusiness Platform. All rights reserved.
        </div>
      </footer>
    </div>
  )
}
