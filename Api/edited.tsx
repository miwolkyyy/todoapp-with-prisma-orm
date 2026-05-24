"use server";

export const editable = async ({ item, edit }: { item: any; edit: string }) => {
  const { prisma } = await import("@/Lib/prisma");
  await prisma.todo.update({
    where: {
      id: item.id,
    },
    data: {
      tasks: edit,
    },
  });
};
