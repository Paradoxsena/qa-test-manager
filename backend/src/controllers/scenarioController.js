import prisma from "../lib/prisma.js";

export async function getScenarios(req, res) {
  try {
    const scenarios = await prisma.scenario.findMany({
      include: {
        requirement: true,
      },
    });

    res.json(scenarios);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar cenários" });
  }
}

export async function getScenarioById(req, res) {
  try {
    const { id } = req.params;

    const scenario = await prisma.scenario.findUnique({
      where: { id: Number(id) },
      include: {
        requirement: true,
      },
    });

    if (!scenario) {
      return res.status(404).json({ error: "Cenário não encontrado" });
    }

    res.json(scenario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar cenário" });
  }
}

export async function createScenario(req, res) {
  try {
    const { requirementId, title, description, steps, expectedResult } = req.body;

    const scenario = await prisma.scenario.create({
      data: {
        requirementId: Number(requirementId),
        title,
        description,
        steps,
        expectedResult,
      },
    });

    res.status(201).json(scenario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao criar cenário" });
  }
}

export async function updateScenario(req, res) {
  try {
    const { id } = req.params;

    if (!req.body) {
      return res.status(400).json({ error: "Body da requisição não enviado" });
    }

    const { requirementId, title, description, steps, expectedResult } = req.body;

    const data = {};
    if (requirementId !== undefined) data.requirementId = Number(requirementId);
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (steps !== undefined) data.steps = steps;
    if (expectedResult !== undefined) data.expectedResult = expectedResult;

    const scenario = await prisma.scenario.update({
      where: { id: Number(id) },
      data,
    });

    res.json(scenario);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao atualizar cenário" });
  }
}

export async function deleteScenario(req, res) {
  try {
    const { id } = req.params;

    await prisma.scenario.delete({
      where: { id: Number(id) },
    });

    res.json({ message: "Cenário removido com sucesso" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao remover cenário" });
  }
}

export async function getScenarioExecutions(req, res) {
  try {
    const { id } = req.params;

    const executions = await prisma.testExecution.findMany({
      where: {
        scenarioId: Number(id)
      },
      include: {
        scenario: true
      }
    });

    res.json(executions);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Erro ao buscar execuções do cenário" });
  }
}

