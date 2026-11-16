import { type SchemaTypeDefinition } from 'sanity'
import { heroType } from './schemaTypes/heroType'
import { servicesType } from './schemaTypes/servicesType'
import { machinery } from './schemaTypes/machinery'
import { quoteRequestType } from './schemaTypes/quoteRequest'
import { productType } from './schemaTypes/product'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [heroType, servicesType, machinery, quoteRequestType, productType],
}
