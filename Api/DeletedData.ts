"use server";

export const deleteData = async (id: string) => {
  const { prisma } = await import("@/Lib/prisma");
  return await prisma.todo.delete({
    where: {
      id: id,
    },
  });
};
