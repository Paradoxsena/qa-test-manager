import prisma from "../lib/prisma.js";

export async function getTestExecutions(req, res) {
  try {
    const executions = await prisma.testExecution.findMany({
      include: {
        scenario: true,
      },
    });

    res.json(executions);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar execuções de teste" });
  }
}

export async function getTestExecutionById(req, res) {
  try {
    const { id } = req.params;

    const execution = await prisma.testExecution.findUnique({
      where: { id: Number(id) },
      include: {
        scenario: true,
      },
    });

    if (!execution) {
      return res.status(404).json({ error: "Execução de teste não encontrada" });
    }

    res.json(execution);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar execução de teste" });
  }
}

export async function createTestExecution(req, res) {
  try {
    const { scenarioId, tester, status, notes } = req.body;

    const execution = await prisma.testExecution.create({
      data: {
        scenarioId: Number(scenarioId),
        tester,
        status,
        notes,
      },
    });

    res.status(201).json(execution);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar execução de teste" });
  }
}

export async function updateTestExecution(req, res) {
  try {
    const { id } = req.params;

    if (!req.body) {
      return res.status(400).json({ error: "Body da requisição não enviado" });
    }

    const { scenarioId, tester, status, notes } = req.body;

    const data = {};
    if (scenarioId !== undefined) data.scenarioId = Number(scenarioId);
    if (tester !== undefined) data.tester = tester;
    if (status !== undefined) data.status = status;
    if (notes !== undefined) data.notes = notes;

    const execution = await prisma.testExecution.update({
      where: { id: Number(id) },
      data,
    });

    res.json(execution);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar execução de teste" });
  }
}

export async function deleteTestExecution(req, res) {
  try {
    const { id } = req.params;

    await prisma.testExecution.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Execução de teste removida com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover execução de teste" });
  }
}