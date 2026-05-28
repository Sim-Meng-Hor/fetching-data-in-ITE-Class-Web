import ProductList from "@/app/products/productList";
import NavbarPage from "@/app/navbar-component-01/page";

export default function ProductsPage() {
    return (
        <>
            <header className="sticky top-0 z-50">
                <NavbarPage/>
            </header>
            <main className="container mx-auto">
                <ProductList/>
            </main>
        </>

    )
}