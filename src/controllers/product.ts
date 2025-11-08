import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export const getAllProducts = async (req: Request, res: Response) => {
  try {
    const products = await prisma.product.findMany({
      include: { variants: true },
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  const id = Number(req.params.id);
  try {
    const product = await prisma.product.findUnique({
      where: { id },
      include: { variants: true },
    });
    if (!product) return res.status(404).json({ error: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const getProductsByCategory = async (req: Request, res: Response) => {
  const { category } = req.query;
  try {
    const products = await prisma.product.findMany({
      where: { category: category as string },
      include: { variants: true },
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};

export const createProduct = async (req: Request, res: Response) => {
  const { name, price, category, imageUrl, inStock, variants } = req.body;

  if (!name || !price) {
    return res.status(400).json({ error: "Name and price are required" });
  }

  try {
    const product = await prisma.product.create({
      data: {
        name,
        price,
        category,
        imageUrl,
        inStock: inStock ?? true,
        variants: {
          create: variants?.map((v: any) => ({ name: v.name })) || [],
        },
      },
      include: { variants: true },
    });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
