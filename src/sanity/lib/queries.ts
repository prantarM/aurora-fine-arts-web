import { groq } from 'next-sanity'

export const heroQuery = groq`*[_type == "hero"][0]{
  headline,
  subheadline,
  "backgroundMediaUrl": backgroundMedia.asset->url
}`

export const servicesQuery = groq`*[_type == "service"]{
  _id,
  title,
  description,
  icon,
  "hoverImageUrl": hoverImage.asset->url
}`

export const machineryQuery = groq`*[_type == "machinery"] | order(_createdAt asc) {
  _id,
  "machineName": coalesce(machineName, pressName),
  "pressName": coalesce(pressName, machineName),
  capacity,
  technicalSpecs,
  image,
  "imageUrl": coalesce(image.asset->url, placeholderImage.asset->url),
  "placeholderImageUrl": coalesce(placeholderImage.asset->url, image.asset->url)
}`

export const featuredProductsQuery = groq`*[_type == "product" && featured == true]{
  _id,
  title,
  shortDescription,
  "imageUrl": image.asset->url,
  accentColor
}`

export const allProductsQuery = groq`*[_type == "product"]{
  _id,
  title,
  shortDescription,
  "imageUrl": image.asset->url,
  accentColor
}`
