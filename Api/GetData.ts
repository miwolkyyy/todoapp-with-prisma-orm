"use server";

export const GetData = async () => {
  try {
    const { prisma } = await import("@/Lib/prisma");
    const data = await prisma.todo.findMany();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};
