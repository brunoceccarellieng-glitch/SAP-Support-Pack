
import { GoogleGenAI, Type, Schema } from "@google/genai";
import { UpgradeParams, UpgradePlan } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const upgradePlanSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    projectName: { type: Type.STRING, description: "A professional name for the upgrade project" },
    executiveSummary: { type: Type.STRING, description: "A high-level summary of the upgrade scope and goals (in Italian)" },
    phases: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          name: { type: Type.STRING, description: "Phase name (e.g., Preparation, Sandbox, Dev, QA, Prod)" },
          totalDuration: { type: Type.NUMBER, description: "Estimated duration in days" },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                title: { type: Type.STRING, description: "Task title (in Italian)" },
                description: { type: Type.STRING, description: "Detailed task description (in Italian)" },
                durationDays: { type: Type.NUMBER },
                role: { type: Type.STRING, description: "Responsible role (e.g., Basis, ABAP, Functional)" },
                criticality: { type: Type.STRING, enum: ["High", "Medium", "Low"] }
              },
              required: ["id", "title", "description", "durationDays", "role", "criticality"]
            }
          }
        },
        required: ["name", "totalDuration", "tasks"]
      }
    },
    risks: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          category: { type: Type.STRING },
          description: { type: Type.STRING, description: "Risk description (in Italian)" },
          probability: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          impact: { type: Type.STRING, enum: ["High", "Medium", "Low"] },
          mitigation: { type: Type.STRING, description: "Mitigation strategy (in Italian)" }
        },
        required: ["category", "description", "probability", "impact", "mitigation"]
      }
    },
    hcmSpecifics: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          details: { type: Type.STRING, description: "Technical details specific to HCM (in Italian)" },
          sapNotes: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["topic", "details", "sapNotes"]
      }
    }
  },
  required: ["projectName", "executiveSummary", "phases", "risks", "hcmSpecifics"]
};

export const generateUpgradePlan = async (params: UpgradeParams): Promise<UpgradePlan> => {
  const prompt = `
    Act as a Senior SAP HCM Technical Architect and Project Manager.
    Generate a detailed Support Package Upgrade plan for an SAP S/4HANA HCM system.
    
    Context:
    - Current Version: ${params.currentVersion}
    - Target Version: ${params.targetVersion}
    - System ID: ${params.systemId}
    - Landscape: ${params.landscapeSize}
    - Fiori Included: ${params.includeFiori}
    - Parallel Payroll Testing Required: ${params.parallelPayroll}
    - Parallel Time Management Testing Required: ${params.parallelTimeManagement}

    Requirements:
    1. Structure the plan into standard SAP Activate phases.
    2. Focus heavily on Time Management (Gestione Tempi) and Payroll (Paghe).
    3. Include tasks for:
       - SPAU/SPDD.
       - Post-processing for Payroll (RPCALCI0) and Time Evaluation (RPTIME00).
       - Parallel run comparison for both Payroll and Time Management if requested.
       - Verification of Schemas (PE01) and Rules (PE02).
       - Legal change notes (Note legali).
    4. Identify risks related to Schema regressions and Cluster integrity (B1, B2, PCL2).
    
    IMPORTANT: The content of the response (descriptions, titles, summaries) MUST be in ITALIAN.
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: upgradePlanSchema,
      temperature: 0.3,
    }
  });

  if (!response.text) {
    throw new Error("No response from Gemini");
  }

  return JSON.parse(response.text) as UpgradePlan;
};
