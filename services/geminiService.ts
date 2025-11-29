import { GoogleGenAI, Type } from "@google/genai";
import { NameRequest, GeneratedResponse } from "../types";
import { REFERENCE_TEXT } from "../constants";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API Key is missing. Please set process.env.API_KEY.");
    }
    return new GoogleGenAI({ apiKey });
};

export const generateNames = async (request: NameRequest): Promise<GeneratedResponse> => {
    const ai = getClient();

    const elementPreference = request.preferredElements.length > 0 
        ? `特别强调需要在名字中包含以下五行属性：${request.preferredElements.join('、')}。请务必参考以下偏旁部首指南来选择汉字：\n${REFERENCE_TEXT}`
        : "请根据生辰八字推算需要补足的五行属性。";

    const prompt = `
    你是一位精通中国传统文化、五行八字、周易起名以及古诗词的国学大师。
    请根据以下信息为一个新生儿起名：
    
    【基本信息】
    姓氏：${request.surname}
    性别：${request.gender}
    出生日期：${request.birthDate}
    出生时间：${request.birthTime}
    名字长度：${request.nameLength === 2 ? '单字名 (姓+名 共2字)' : '双字名 (姓+名 共3字)'}
    
    【五行要求】
    ${elementPreference}
    
    【其他要求】
    1. 名字必须有出处，最好出自《诗经》、《楚辞》、《唐诗》、《宋词》等经典。
    2. 解释名字的寓意、五行结构、音律美感。
    3. 避免生僻字，避免谐音梗。
    4. 给出重名率预估和简单的性格画像。
    
    请返回JSON格式的数据。
    `;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
            responseMimeType: 'application/json',
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    baziAnalysis: {
                        type: Type.STRING,
                        description: "简要分析生辰八字的五行强弱，以及为什么需要补某种属性。",
                    },
                    suggestions: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                name: { type: Type.STRING, description: "完整的姓名" },
                                pinyin: { type: Type.STRING, description: "姓名的拼音" },
                                fiveElementsAnalysis: { type: Type.STRING, description: "五行结构分析，如'金水相生'" },
                                meaning: { type: Type.STRING, description: "名字的文化意象和寓意" },
                                source: { type: Type.STRING, description: "名字的古文或诗词出处" },
                                score: { type: Type.NUMBER, description: "推荐指数 0-100" },
                                tags: { type: Type.ARRAY, items: { type: Type.STRING }, description: "名字的关键词标签" },
                                popularity: { type: Type.STRING, description: "重名率及同名情况说明" }
                            },
                            required: ["name", "pinyin", "fiveElementsAnalysis", "meaning", "source", "score", "tags", "popularity"]
                        }
                    }
                },
                required: ["baziAnalysis", "suggestions"]
            }
        }
    });

    const text = response.text;
    if (!text) {
        throw new Error("No response from AI");
    }

    try {
        return JSON.parse(text) as GeneratedResponse;
    } catch (e) {
        console.error("Failed to parse JSON", text);
        throw new Error("AI response format error");
    }
};
