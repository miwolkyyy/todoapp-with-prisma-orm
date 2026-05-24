"use server";

export const toggleCompleted = async (id: string, completed: boolean) => {
  const { prisma } = await import("@/Lib/prisma");
  const updated = await prisma.todo.update({
    where: { id },
    data: { completed },
  });
  return updated;
};
