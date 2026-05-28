import { notFound } from "next/navigation"

import ProductDetailView from "@/components/product-detail-view"
import type { ProductResponse } from "@/lib/types/product"

const BASE_URL = process.env.NEXT_PUBLIC_API

type PageProps = {
    params: Promise<{ slug: string }>
    searchParams: Promise<{ id?: string }>
}

function normalizeSlug(value: string) {
    return decodeURIComponent(value).trim().toLowerCase()
}

async function tryFetchProduct(url: string): Promise<ProductResponse | null> {
    try {
        const response = await fetch(url, { cache: "no-store" })
        if (!response.ok) return null

        const payload = await response.json()

        if (Array.isArray(payload)) {
            return payload[0] ?? null
        }

        if (payload && typeof payload === "object") {
            return payload as ProductResponse
        }
    } catch {
        return null
    }

    return null
}

async function getProductById(id: number): Promise<ProductResponse | null> {
    if (!BASE_URL) return null

    return tryFetchProduct(`${BASE_URL}/api/v1/products/${id}`)
}

async function getProduct(slug: string): Promise<ProductResponse | null> {
    if (!BASE_URL) return null

    const normalizedSlug = normalizeSlug(slug)

    const directBySlug = await tryFetchProduct(
        `${BASE_URL}/api/v1/products/slug/${encodeURIComponent(normalizedSlug)}`
    )

    if (directBySlug && normalizeSlug(directBySlug.slug) === normalizedSlug) {
        return directBySlug
    }

    const directByParam = await tryFetchProduct(
        `${BASE_URL}/api/v1/products/${encodeURIComponent(normalizedSlug)}`
    )

    if (directByParam && normalizeSlug(directByParam.slug) === normalizedSlug) {
        return directByParam
    }

    try {
        const maxPages = 10
        const limit = 20

        for (let page = 1; page <= maxPages; page += 1) {
            const response = await fetch(
                `${BASE_URL}/api/v1/products?page=${page}&limit=${limit}`,
                { cache: "no-store" }
            )

            if (!response.ok) {
                continue
            }

            const products: ProductResponse[] = await response.json()
            const matched = products.find(
                (product) => normalizeSlug(product.slug) === normalizedSlug
            )

            if (matched) {
                return matched
            }

            if (products.length < limit) {
                break
            }
        }

        return null
    } catch {
        return null
    }
}

export default async function ProductDetailPage({ params, searchParams }: PageProps) {
    const { slug } = await params
    const { id } = await searchParams

    let product: ProductResponse | null = null

    if (id && Number.isFinite(Number(id))) {
        product = await getProductById(Number(id))
    }

    if (!product) {
        product = await getProduct(slug)
    }

    if (!product) {
        notFound()
    }

    return <ProductDetailView product={product} />
}

