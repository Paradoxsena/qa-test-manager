import prisma from "../lib/prisma.js";

export async function getRequirements(req, res) {
  try {
    const requirements = await prisma.requirement.findMany({
      include: { project: true },
    });

    res.json(requirements);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar requisitos" });
  }
}

export async function getRequirementById(req, res) {
  try {
    const { id } = req.params;

    const requirement = await prisma.requirement.findUnique({
      where: { id: Number(id) },
      include: { project: true },
    });

    if (!requirement) {
      return res.status(404).json({ error: "Requisito não encontrado" });
    }

    res.json(requirement);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar requisito" });
  }
}

export async function createRequirement(req, res) {
  try {
    const { projectId, code, title, description, module, priority, status, notes } = req.body;

    const requirement = await prisma.requirement.create({
      data: {
        projectId,
        code,
        title,
        description,
        module,
        priority,
        status,
        notes,
      },
    });

    res.status(201).json(requirement);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar requisito" });
  }
}

export async function updateRequirement(req, res) {
  try {
    const { id } = req.params;

    if (!req.body) {
  return res.status(400).json({ error: "Body da requisição não enviado" });
  }

    // garante que o ID é número
    const requirementId = Number(id);

    // pega só os campos enviados
    const {
      projectId,
      code,
      title,
      description,
      module,
      priority,
      status,
      notes,
    } = req.body;

    // monta o objeto data dinamicamente (evita undefined)
    const data = {};
    if (projectId !== undefined) data.projectId = Number(projectId);
    if (code !== undefined) data.code = code;
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (module !== undefined) data.module = module;
    if (priority !== undefined) data.priority = priority;
    if (status !== undefined) data.status = status;
    if (notes !== undefined) data.notes = notes;

    const requirement = await prisma.requirement.update({
      where: { id: requirementId },
      data,
    });

    res.json(requirement);
  } catch (error) {
    console.error(error); // importante para ver o erro real no terminal
    res.status(500).json({ error: "Erro ao atualizar requisito" });
  }
}

export async function deleteRequirement(req, res) {
  try {
    const { id } = req.params;

    const existingRequirement = await prisma.requirement.findUnique({
      where: { id: Number(id) },
    });

    if (!existingRequirement) {
      return res.status(404).json({ error: "Requisito não encontrado" });
    }

    await prisma.requirement.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Requisito removido com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover requisito" });
  }
}

export async function getRequirementScenarios(req, res) {
  try {
    const { id } = req.params;

    const requirement = await prisma.requirement.findUnique({
      where: { id: Number(id) },
    });

    if (!requirement) {
      return res.status(404).json({ error: "Requisito não encontrado" });
    }

    const scenarios = await prisma.scenario.findMany({
      where: {
        requirementId: Number(id),
      },
      orderBy: {
        id: "asc",
      },
    });

    res.json(scenarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar cenários do requisito" });
  }
}