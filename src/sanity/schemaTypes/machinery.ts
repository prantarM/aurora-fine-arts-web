import { defineField, defineType } from "sanity";

export const machinery = defineType({
  name: "machinery",
  title: "Machinery",
  type: "document",
  fields: [
    defineField({
      name: "machineName",
      title: "Machine Name",
      type: "string",
      description: 'Industrial press or finishing unit name (e.g., "HEIDELBERG SPEEDMASTER CX 102")',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "capacity",
      title: "Capacity",
      type: "string",
      description: 'Throughput speed (e.g., "16,500 sheets/hour")',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "technicalSpecs",
      title: "Technical Specs",
      type: "array",
      of: [{ type: "string" }],
      description: 'Bento-tags like "8 Colors", "UV Curable"',
      validation: (rule) => rule.required().min(1),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
      },
    }),
  ],
});

export const machineryType = machinery;
export default machinery;
