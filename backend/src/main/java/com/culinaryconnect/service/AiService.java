package com.culinaryconnect.service;
import com.culinaryconnect.dto.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.util.*;

@Service
@RequiredArgsConstructor
public class AiService {

    @Value("${app.anthropic.api-key:}")
    private String apiKey;

    private final RestTemplate restTemplate;

    private static final Map<String, String> TIPS = new LinkedHashMap<>();
    static {
        TIPS.put("pasta", "Boil pasta in heavily salted water for 8-10 minutes until al dente. Reserve some pasta water before draining to adjust sauce consistency.");
        TIPS.put("rice", "Use a 1:2 ratio of rice to water. Bring to boil, then simmer covered for 18 minutes. Let rest 5 minutes before fluffing.");
        TIPS.put("chicken", "Always cook chicken to an internal temperature of 165°F (74°C). Let rest 5 minutes after cooking to retain juices.");
        TIPS.put("cake", "Make sure all ingredients are at room temperature. Don't overmix the batter. Preheat oven fully before baking.");
        TIPS.put("soup", "Start with a good base (onion, garlic, celery) sautéed in butter or oil. Build flavors slowly and season at the end.");
        TIPS.put("steak", "Pat dry before cooking for a better sear. Use high heat. Let rest at least 5 minutes before cutting.");
        TIPS.put("bread", "Don't rush the rise. Yeast needs time. A warm (not hot) environment helps. Score the top before baking for better expansion.");
        TIPS.put("egg", "For perfect scrambled eggs, use low heat and remove from pan while still slightly wet as they continue cooking from residual heat.");
        TIPS.put("vegetable", "Roasting vegetables at 400°F (200°C) brings out natural sweetness. Don't overcrowd the pan so they roast, not steam.");
        TIPS.put("fish", "Fish is done when it flakes easily with a fork. Avoid overcooking. Most fillets only need 3-4 minutes per side.");
    }

    public AiResponse chat(AiRequest req) {
        String msg = req.getMessage() != null ? req.getMessage().toLowerCase() : "";

        // Use real API if key is provided
        if (apiKey != null && !apiKey.isBlank() && !apiKey.equals("YOUR_API_KEY_HERE")) {
            try {
                return callAnthropicApi(req.getMessage());
            } catch (Exception e) {
                // Fall through to hardcoded tips
            }
        }

        // Fallback: hardcoded cooking tips
        for (Map.Entry<String, String> entry : TIPS.entrySet()) {
            if (msg.contains(entry.getKey())) {
                return AiResponse.builder().reply(entry.getValue()).build();
            }
        }

        return AiResponse.builder().reply(
            "Great question! Here are some universal cooking tips: " +
            "1) Always read the full recipe before starting. " +
            "2) Use fresh ingredients for best results. " +
            "3) Mise en place - prep everything before you cook. " +
            "4) Taste as you go and adjust seasoning. " +
            "5) Let meat rest before cutting to retain juices. " +
            "Feel free to ask about specific ingredients or dishes!"
        ).build();
    }

    private AiResponse callAnthropicApi(String message) {
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("x-api-key", apiKey);
        headers.set("anthropic-version", "2023-06-01");

        Map<String, Object> body = new LinkedHashMap<>();
        body.put("model", "claude-3-haiku-20240307");
        body.put("max_tokens", 512);
        body.put("system", "You are Chef AI, a helpful culinary assistant. Give concise, practical cooking advice.");
        body.put("messages", List.of(Map.of("role", "user", "content", message)));

        var entity = new HttpEntity<>(body, headers);
        var response = restTemplate.postForEntity(
            "https://api.anthropic.com/v1/messages", entity, Map.class);

        @SuppressWarnings("unchecked")
        List<Map<String, Object>> content = (List<Map<String, Object>>) response.getBody().get("content");
        String reply = content.stream()
            .filter(c -> "text".equals(c.get("type")))
            .map(c -> (String) c.get("text"))
            .findFirst().orElse("I'm here to help with your cooking questions!");

        return AiResponse.builder().reply(reply).build();
    }
}
