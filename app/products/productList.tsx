import {ProductResponse} from "@/lib/types/product";
import CardProductDemo from "@/components/shadcn-studio/card/card-12";
import Link from "next/link";

const BASE_URL = process.env.NEXT_PUBLIC_API;
export default async function ProductList(){
    const response = await fetch(`${BASE_URL}/api/v1/products`)
    const products:ProductResponse[] = await response.json();
    return (
        <Link href="/products">
            <div className="container mx-auto">
                <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 xg:grid-cols-5 gap-4 m-15">
                    {
                        products.map((product, index) =>(
                            <CardProductDemo
                                key={index}
                                title={product.title}
                                images={product.images}
                                slug={product.slug}
                                category={product.category}
                                price={product.price}
                                id={product.id}
                                description={product.description}
                            />
                        ))
                    }
                </section>
            </div>
        </Link>
    )
}