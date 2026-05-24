"use server";

export const submitTask = async (tasks: string) => {
  try {
    const { prisma } = await import("@/Lib/prisma");
    const data = await prisma.todo.create({
      data: {
        tasks,
        completed: false,
      },
    });
    return data;
  } catch (error) {
    console.error("Error creating task:", error);
    throw error;
  }
};
