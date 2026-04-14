import { useEffect, useState } from "react";
import api from "../services/api";

function RequirementTable() {
  const [requirements, setRequirements] = useState([]);
  const [expandedRequirementId, setExpandedRequirementId] = useState(null);
  const [scenariosByRequirement, setScenariosByRequirement] = useState({});
  const [loadingScenarios, setLoadingScenarios] = useState(false);

  useEffect(() => {
    async function fetchRequirements() {
      try {
        const response = await api.get("/requirements");
        setRequirements(response.data);
      } catch (error) {
        console.error("Erro ao buscar requirements:", error);
      }
    }

    fetchRequirements();
  }, []);

  async function handleToggleScenarios(requirementId) {
    if (expandedRequirementId === requirementId) {
      setExpandedRequirementId(null);
      return;
    }

    setExpandedRequirementId(requirementId);

    if (!scenariosByRequirement[requirementId]) {
      try {
        setLoadingScenarios(true);
        const response = await api.get(`/requirements/${requirementId}/scenarios`);

        setScenariosByRequirement((prev) => ({
          ...prev,
          [requirementId]: response.data,
        }));
      } catch (error) {
        console.error("Erro ao buscar cenários:", error);
      } finally {
        setLoadingScenarios(false);
      }
    }
  }

  return (
    <div>
      <h2>Mapa QA - Requirements</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Código</th>
            <th>Título</th>
            <th>Módulo</th>
            <th>Prioridade</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {requirements.map((req) => (
            <>
              <tr key={req.id}>
                <td>{req.id}</td>
                <td>{req.code}</td>
                <td>{req.title}</td>
                <td>{req.module || "-"}</td>
                <td>{req.priority || "-"}</td>
                <td>{req.status || "-"}</td>
                <td>
                  <button onClick={() => handleToggleScenarios(req.id)}>
                    {expandedRequirementId === req.id ? "Ocultar Cenários" : "Ver Cenários"}
                  </button>
                </td>
              </tr>

              {expandedRequirementId === req.id && (
                <tr>
                  <td colSpan="7">
                    <div style={{ padding: "12px" }}>
                      <h3>Cenários do Requirement {req.code}</h3>

                      {loadingScenarios ? (
                        <p>Carregando cenários...</p>
                      ) : scenariosByRequirement[req.id]?.length > 0 ? (
                        <table>
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Título</th>
                              <th>Descrição</th>
                              <th>Expected Result</th>
                            </tr>
                          </thead>
                          <tbody>
                            {scenariosByRequirement[req.id].map((scenario) => (
                              <tr key={scenario.id}>
                                <td>{scenario.id}</td>
                                <td>{scenario.title}</td>
                                <td>{scenario.description || "-"}</td>
                                <td>{scenario.expectedResult || "-"}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      ) : (
                        <p>Nenhum cenário encontrado para este requirement.</p>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RequirementTable;