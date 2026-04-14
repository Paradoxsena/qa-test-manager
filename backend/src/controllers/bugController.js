import prisma from "../lib/prisma.js";

export async function getBugs(req, res) {
  try {
    const bugs = await prisma.bug.findMany({
      include: {
        testExecution: true,
      },
    });

    res.json(bugs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar bugs" });
  }
}

export async function getBugById(req, res) {
  try {
    const { id } = req.params;

    const bug = await prisma.bug.findUnique({
      where: { id: Number(id) },
      include: {
        testExecution: true,
      },
    });

    if (!bug) {
      return res.status(404).json({ error: "Bug não encontrado" });
    }

    res.json(bug);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar bug" });
  }
}

export async function createBug(req, res) {
  try {
    const {
      testExecutionId,
      title,
      description,
      severity,
      status,
      reportedBy,
      assignedTo,
    } = req.body;

    const bug = await prisma.bug.create({
      data: {
        testExecutionId: Number(testExecutionId),
        title,
        description,
        severity,
        status,
        reportedBy,
        assignedTo,
      },
    });

    res.status(201).json(bug);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar bug" });
  }
}

export async function updateBug(req, res) {
  try {
    const { id } = req.params;

    if (!req.body) {
      return res.status(400).json({ error: "Body da requisição não enviado" });
    }

    const {
      testExecutionId,
      title,
      description,
      severity,
      status,
      reportedBy,
      assignedTo,
    } = req.body;

    const data = {};
    if (testExecutionId !== undefined) data.testExecutionId = Number(testExecutionId);
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (severity !== undefined) data.severity = severity;
    if (status !== undefined) data.status = status;
    if (reportedBy !== undefined) data.reportedBy = reportedBy;
    if (assignedTo !== undefined) data.assignedTo = assignedTo;

    const bug = await prisma.bug.update({
      where: { id: Number(id) },
      data,
    });

    res.json(bug);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar bug" });
  }
}

export async function deleteBug(req, res) {
  try {
    const { id } = req.params;

    await prisma.bug.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Bug removido com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover bug" });
  }
}