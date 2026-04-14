import prisma from "../lib/prisma.js";

export async function getProjects(req, res) {
  try {
    const projects = await prisma.project.findMany();
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar projetos" });
  }
}

export async function createProject(req, res) {
  try {
    const { name, description } = req.body;

    const project = await prisma.project.create({
      data: {
        name,
        description,
      },
    });

    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar projeto" });
  }
}