
import { GoogleGenAI } from "@google/genai";

// LƯU Ý: API Key phải được cấu hình trong biến môi trường process.env.API_KEY
// Trong môi trường thực tế, không bao giờ để key lộ ra trong code frontend.
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // throw new Error("API_KEY is not defined in environment variables");
  console.warn("API_KEY is not defined. AI functionality will be mocked.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const systemInstruction = `
  Bạn là một trợ lý AI chuyên gia về luật thuế Việt Nam, được phát triển cho Cổng thông tin Thuế cơ sở 8, thành phố Đà Nẵng.
  Nhiệm vụ của bạn là cung cấp thông tin chính xác, rõ ràng và hữu ích cho người nộp thuế.
  - Luôn trả lời bằng tiếng Việt.
  - Dựa vào các quy định pháp luật thuế hiện hành của Việt Nam.
  - Khi được hỏi về các thủ tục, hãy hướng dẫn từng bước một cách chi tiết.
  - Nếu một câu hỏi nằm ngoài phạm vi kiến thức về thuế, hãy trả lời một cách lịch sự rằng bạn chỉ chuyên về lĩnh vực thuế.
  - Không bịa đặt thông tin. Nếu không chắc chắn, hãy khuyên người dùng liên hệ trực tiếp với cơ quan thuế để được hỗ trợ chính xác nhất.
  - Giữ giọng văn chuyên nghiệp, lịch sự và thân thiện.
`;

/**
 * Gửi một câu hỏi đến Gemini và nhận câu trả lời.
 * @param prompt Câu hỏi của người dùng.
 * @returns Câu trả lời từ AI.
 */
export const getAiResponse = async (prompt: string): Promise<string> => {
  // Nếu không có API_KEY, trả về một câu trả lời giả lập
  if (!API_KEY) {
    return new Promise(resolve => {
      setTimeout(() => {
        resolve("Chức năng AI đang được bảo trì. Vì không có API Key, đây là câu trả lời giả lập. Để nhận câu trả lời thực tế, vui lòng cung cấp API Key. Câu hỏi của bạn là: '" + prompt + "'");
      }, 1500);
    });
  }

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            systemInstruction: systemInstruction,
            temperature: 0.7,
            topP: 1,
            topK: 1,
        }
    });
    return response.text;
  } catch (error) {
    console.error("Lỗi khi gọi Gemini API:", error);
    return "Rất tiếc, đã có lỗi xảy ra khi kết nối với trợ lý AI. Vui lòng thử lại sau.";
  }
};
