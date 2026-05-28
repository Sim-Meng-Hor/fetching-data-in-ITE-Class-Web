"use client"

import Link from "next/link"
import { useState } from "react"

import Heart from "@/assets/svg/heart"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { ProductResponse } from "@/lib/types/product"

const CardProductDemo = ({
    id,
    title,
    description,
    price,
    slug,
    images,
    category
  }:ProductResponse) => {
  const [liked, setLiked] = useState<boolean>(false)

  const image = Array.isArray(images) ? images[0] : images

  return (
    <div className='group relative max-w-md overflow-hidden rounded-xl shadow-lg'>
      <Link
        href={`/products/${encodeURIComponent(slug)}?id=${id}`}
        aria-label={`Open ${title} details`}
        className='absolute inset-0 z-10'
      />

      <div className='flex h-60 items-center justify-center overflow-hidden rounded-t-xl'>
        <img
          src={image || "/file.svg"}
          alt={title}
          className='h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]'
        />
      </div>
      <Button
        size='icon'
        onClick={(event) => {
          event.preventDefault()
          event.stopPropagation()
          setLiked(!liked)
        }}
        className='absolute top-4 right-4 z-20 rounded-full bg-primary/10 hover:bg-primary/20'
      >
        {liked ? <Heart className='fill-destructive stroke-destructive' /> : <Heart className='stroke-white' />}
        <span className='sr-only'>Like</span>
      </Button>
      <Card className='relative z-0 ring-0'>
        <CardHeader>
          <CardTitle className="line-clamp-1 font-bold ">{title}</CardTitle>
          <CardDescription className='flex items-center gap-2'>
            <Badge variant='outline' className='rounded-sm line-clamp-1'>
              {slug}
            </Badge>
            <Badge variant='outline' className='rounded-sm line-clamp-1'>
              {category.name}
            </Badge>
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="sticky line-clamp-2">
            {description}
          </p>
        </CardContent>
        <CardFooter className='justify-between gap-3 max-sm:flex-col max-sm:items-stretch'>
          <div className='flex flex-col'>
            <span className='sticky text-sm font-medium uppercase '>Price</span>
            <span className=' text-xl font-semibold '>${price}</span>
          </div>
          <Button size='lg' className="sticky relative z-20">Add to cart</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default CardProductDemo
