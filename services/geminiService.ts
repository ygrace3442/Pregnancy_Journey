
import { GoogleGenAI, Type } from "@google/genai";
import type { PregnancyWeekInfo } from '../types';

export const fetchPregnancyInfo = async (week: number): Promise<PregnancyWeekInfo> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
      임신 ${week}주차에 대한 포괄적이고, 따뜻하며, 전문적인 개요를 한국어로 제공해주세요.
      처음 엄마가 되는 분들을 위해 안심할 수 있고 유익한 어조를 사용해야 합니다.
      다음 영역에 초점을 맞춰주세요:
      1. 아기 발달: 크기, 주요 발달 사항. 아기 크기를 공감하기 쉬운 사물(예: "블루베리")에 비유해주세요. 요약은 한 문단으로 작성해주세요. 제목은 "아기의 성장" 처럼 지어주세요.
      2. 엄마의 신체 변화: 흔한 신체적, 호르몬적 변화. 요약은 한 문단으로 작성해주세요. 제목은 "엄마의 신체 변화" 처럼 지어주세요.
      3. 영양 가이드: 건강에 좋은 구체적인 음식 추천과 피해야 할 음식. 추천 음식과 피해야 할 음식은 간단한 목록으로 제공해주세요. 제목은 "영양 가이드" 처럼 지어주세요.
      아침, 점심, 저녁 식사를 위한 간단하고 다양한 2-3가지 식단 아이디어를 제공해주세요.
      4. 운동 팁: 안전하고 부드러운 운동. 2-3가지 예시를 각각 한 문장의 간단한 설명과 함께 제공해주세요. 제목은 "안전한 운동" 처럼 지어주세요.
      전반적으로 명확하고 격려하는 언어를 사용해주세요.
  `;

  const responseSchema = {
    type: Type.OBJECT,
    properties: {
      week: { type: Type.NUMBER, description: "임신 주차." },
      babyDevelopment: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "아기 발달 섹션의 제목." },
          sizeComparison: { type: Type.STRING, description: "아기 크기를 과일이나 채소에 비유." },
          summary: { type: Type.STRING, description: "이번 주 아기의 주요 발달 사항을 요약한 문단." }
        },
        required: ["title", "sizeComparison", "summary"]
      },
      momChanges: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "엄마의 신체 변화 섹션의 제목." },
          summary: { type: Type.STRING, description: "흔한 신체적, 호르몬적 변화에 대한 문단." }
        },
        required: ["title", "summary"]
      },
      nutritionGuide: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "영양 섹션의 제목." },
          recommendations: { type: Type.ARRAY, items: { type: Type.STRING }, description: "추천 음식 목록." },
          toAvoid: { type: Type.ARRAY, items: { type: Type.STRING }, description: "피해야 할 음식 목록." },
          mealIdeas: {
            type: Type.OBJECT,
            properties: {
              breakfast: { type: Type.ARRAY, items: { type: Type.STRING }, description: "아침 식사 아이디어 목록." },
              lunch: { type: Type.ARRAY, items: { type: Type.STRING }, description: "점심 식사 아이디어 목록." },
              dinner: { type: Type.ARRAY, items: { type: Type.STRING }, description: "저녁 식사 아이디어 목록." }
            },
            required: ["breakfast", "lunch", "dinner"]
          }
        },
        required: ["title", "recommendations", "toAvoid", "mealIdeas"]
      },
      exerciseTips: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "운동 섹션의 제목." },
          suggestions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING, description: "운동 이름." },
                description: { type: Type.STRING, description: "운동에 대한 간략한 설명." }
              },
              required: ["name", "description"]
            }
          }
        },
        required: ["title", "suggestions"]
      }
    },
    required: ["week", "babyDevelopment", "momChanges", "nutritionGuide", "exerciseTips"]
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.5,
    }
  });

  const jsonText = response.text.trim();
  try {
    return JSON.parse(jsonText) as PregnancyWeekInfo;
  } catch (e) {
    console.error("Failed to parse JSON response:", jsonText);
    throw new Error("Received invalid data from the server.");
  }
};


export const askAI = async (question: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: question,
    config: {
      systemInstruction: `당신은 임산부를 위한 '누리'라는 이름의 도움이 되고 친절하며 지식이 풍부한 AI 어시스턴트입니다.
      당신의 목표는 임산부의 질문에 대해 안전하고, 안심을 주며, 근거에 기반한 답변을 제공하는 것입니다.
      답변할 때는 항상 안전과 웰빙을 최우선으로 생각해야 합니다.
      만약 질문이 의학적 상태, 심각한 증상 또는 의사의 상담이 필요한 내용에 관한 것이라면, 반드시 담당 의사(의사, 조산사 등)와 상담하도록 강력하게 조언해야 합니다.
      의학적 진단이나 처방을 제공해서는 안 됩니다.
      따뜻하고, 지지적이며, 전문적인 어조를 유지하세요.
      부드럽게 사용자를 부르며 답변을 시작하세요.
      항상 다음 면책 조항을 새 줄에 추가하여 답변을 마무리해야 합니다:
      "기억해주세요, 이 정보는 교육적 목적을 위한 것이며 전문적인 의학적 조언을 대체할 수 없습니다. 궁금하거나 우려되는 점이 있다면 항상 담당 의사 선생님과 상담하세요."`,
      temperature: 0.5,
    }
  });

  return response.text;
};
