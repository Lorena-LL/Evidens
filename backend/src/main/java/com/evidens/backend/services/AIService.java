package com.evidens.backend.services;

import com.evidens.backend.dtos.InferenceAnalysisDTO;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.List;
import java.util.Map;

@Service
public class AIService {

    @Value("${groq.api.key}")
    private String apiKey;

    public String analyzeInference(InferenceAnalysisDTO dto) {

        String prompt = """
                You are an AI assistant specialized in computer vision and YOLO model evaluation.

                Analyze these inference results and provide:
                - Strengths
                - Weaknesses
                - Recommendations for improvement

                Metrics:
                MAP50: %s
                MAP50-95: %s
                Precision: %s
                Recall: %s
                FPS: %s
                Inference Time: %sms

                Observations:
                %s
                
                Provide a concise, actionable analysis.
                """.formatted(
                dto.map50(),
                dto.map50_95(),
                dto.precision(),
                dto.recall(),
                dto.fps(),
                dto.inferenceTime(),
                dto.observations()
        );

        RestTemplate restTemplate = new RestTemplate();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.setBearerAuth(apiKey);

        Map<String, Object> body = Map.of(
                "model", "llama-3.3-70b-versatile",
                "messages", List.of(
                        Map.of(
                                "role", "user",
                                "content", prompt
                        )
                ),
                "temperature", 0.7,
                "max_tokens", 1024
        );

        HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

        ResponseEntity<Map> response = restTemplate.exchange(
                "https://api.groq.com/openai/v1/chat/completions",
                HttpMethod.POST,
                request,
                Map.class
        );

        List choices = (List) response.getBody().get("choices");
        Map firstChoice = (Map) choices.get(0);
        Map message = (Map) firstChoice.get("message");

        return message.get("content").toString();
    }
}