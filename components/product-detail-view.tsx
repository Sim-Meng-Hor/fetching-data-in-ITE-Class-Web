"use client"

import * as React from "react"
import Link from "next/link"
import {
  ChevronLeft,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  User,
} from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import type { ProductResponse } from "@/lib/types/product"
import NavbarPage from "@/app/navbar-component-01/page";

const sizes = ["XS", "S", "M", "L", "XL", "XXL"]
const tabs = ["Detail"]

type ProductDetailViewProps = {
  product: ProductResponse
}

function normalizeImages(images: string[] | string | undefined) {
  if (!images) return ["/file.svg"]
  if (Array.isArray(images)) return images.length > 0 ? images : ["/file.svg"]
  return [images]
}

export default function ProductDetailView({ product }: ProductDetailViewProps) {
  const images = normalizeImages(product.images)
  const [selectedImage, setSelectedImage] = React.useState(images[0])
  const [selectedSize, setSelectedSize] = React.useState("S")
  const [selectedTab, setSelectedTab] = React.useState(tabs[0])
  const [liked, setLiked] = React.useState(false)
  const [quantity, setQuantity] = React.useState(1)

  const currentPrice = Number(product.price)
  const previousPrice = Math.max(currentPrice * 1.18, currentPrice + 4)

  return (
      <><NavbarPage/>
    <div className="min-h-screen bg-[#f4f4f2] text-neutral-900">
      <div className="mx-auto max-w-[1440px] px-3 py-3 sm:px-4">
        <div className="overflow-hidden rounded-[22px] bg-white shadow-[0_0_0_1px_rgba(0,0,0,0.06)]">

          <div className="flex items-center justify-between px-5 py-4 sm:px-6">

          </div>
          <div className="grid gap-6 px-4 pb-4 lg:grid-cols-[1.15fr_0.85fr] lg:gap-7 lg:px-5">
            <section className="space-y-4">
              <div className="overflow-hidden rounded-[18px] bg-[#f2f2ef]">
                <div
                  className=" aspect-[4/3] w-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${selectedImage})` }}
                  role="img"
                  aria-label={product.title}
                />
              </div>

              <div className="grid grid-cols-5 gap-3">
                {images.slice(0, 5).map((image, index) => (
                  <button
                    key={`${image}-${index}`}
                    type="button"
                    onClick={() => setSelectedImage(image)}
                    className={`overflow-hidden rounded-[14px] border bg-white p-0.5 transition ${
                      selectedImage === image || (index === 0 && !selectedImage)
                        ? "border-neutral-900"
                        : "border-neutral-200 hover:border-neutral-400"
                    }`}
                    aria-label={`View image ${index + 1}`}
                  >
                    <div
                      className="relative aspect-square w-full rounded-[11px] bg-cover bg-center"
                      style={{ backgroundImage: `url(${image})` }}
                      role="img"
                      aria-label={`${product.title} thumbnail ${index + 1}`}
                    />
                  </button>
                ))}
              </div>
            </section>

            <section className="px-1 pb-2 pt-1 lg:pl-2 lg:pr-4">
              <div className="text-sm text-neutral-500">{product.category.name}</div>
              <h1 className="mt-1 text-[32px] font-semibold leading-[1.05] tracking-tight sm:text-[42px]">
                {product.title}
              </h1>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <div className="flex text-amber-400">
                  {Array.from({ length: 4 }).map((_, index) => (
                    <Star key={index} className="h-5 w-5 fill-current" />
                  ))}
                  <Star className="h-5 w-5 text-neutral-300" />
                </div>
                <span className="text-sm font-medium">4,6</span>
                <span className="text-sm text-neutral-400">(124 Reviews)</span>
              </div>

              <div className="mt-6 flex items-end gap-4">
                <span className="text-xl text-neutral-400 line-through">
                  $ {previousPrice.toFixed(2).replace(".", ",")}
                </span>
                <span className="text-3xl font-semibold tracking-tight">
                  $ {currentPrice.toFixed(2).replace(".", ",")}
                </span>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-base text-neutral-600">Size</p>
                <div className="grid grid-cols-6 gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-12 rounded-lg border text-sm transition ${
                        selectedSize === size
                          ? "border-black bg-black text-white"
                          : "border-neutral-200 bg-white text-neutral-500 hover:border-neutral-400"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3">
                <div className="flex h-12 items-center rounded-lg border border-neutral-200 bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                    className="flex h-12 w-12 items-center justify-center text-neutral-500 hover:text-neutral-900"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-10 text-center text-sm font-medium">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((current) => current + 1)}
                    className="flex h-12 w-12 items-center justify-center text-neutral-500 hover:text-neutral-900"
                    aria-label="Increase quantity"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setLiked((current) => !current)}
                  className={`flex h-12 w-12 items-center justify-center rounded-lg border transition ${
                    liked
                      ? "border-rose-500 bg-rose-50 text-rose-500"
                      : "border-neutral-200 bg-white text-neutral-600 hover:border-neutral-400"
                  }`}
                  aria-label={liked ? "Remove from favorites" : "Add to favorites"}
                >
                  <Heart className={`h-4 w-4 ${liked ? "fill-current" : ""}`} />
                </button>
              </div>

              <div className="mt-5 space-y-3">
                <Button className="h-12 w-full rounded-lg bg-black text-base text-white hover:bg-neutral-800">
                  Checkout Now
                </Button>
                <Button
                  variant="outline"
                  className="h-12 w-full rounded-lg border-neutral-200 bg-white text-base text-neutral-500 hover:bg-neutral-50"
                >
                  Add To Cart
                </Button>
              </div>

              <Separator className="my-8 bg-neutral-200" />

              <div className="flex gap-8 overflow-x-auto text-sm text-neutral-500">
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSelectedTab(tab)}
                    className={`whitespace-nowrap pb-3 transition ${
                      selectedTab === tab
                        ? "border-b-2 border-black font-medium text-black"
                        : ""
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <p className="mt-4 max-w-2xl text-sm leading-6 text-neutral-500">
                {product.description}
              </p>

              <div className="mt-6 flex flex-wrap gap-3 text-sm">
                <Badge variant="outline" className="rounded-full px-3 py-1">
                  {product.slug}
                </Badge>
                <Badge variant="outline" className="rounded-full px-3 py-1">
                  {product.category.name}
                </Badge>
              </div>

              <div className="mt-6 flex items-center gap-3 text-sm text-neutral-500">
                <Link href="/products" className="inline-flex items-center gap-2 hover:text-neutral-900">
                  <ChevronLeft className="h-4 w-4" />
                  Back to products
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
      </>
  )
}


