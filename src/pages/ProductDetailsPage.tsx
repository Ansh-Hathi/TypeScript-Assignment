import React from 'react'
import { useParams } from 'react-router-dom'
import TopOfferBar from '../components/TopOfferBar'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ProductDetailsTop from '../components/ProductDetailsTop'
import ProductReviews from '../components/ProductReviews'
import YouMightAlsoLike from '../components/YouMightAlsoLike'
import { getProductById } from '../data/products'
import { Product } from '../data/products'

function ProductDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const product: Product | null = id ? getProductById(id) ?? null : null

  if (!product) {
    return (
      <>
        <TopOfferBar />
        <Header />
        <div className="min-h-[60vh] flex items-center justify-center">
          <p className="text-xl font-medium">Product not found.</p>
        </div>
        <Footer />
      </>
    )
  }

  return (
    <>
      <TopOfferBar />
      <Header />
      <ProductDetailsTop product={product} />
      <ProductReviews />
      <YouMightAlsoLike currentProductId={product.id} />
      <Footer />
    </>
  )
}

export default ProductDetailsPage
