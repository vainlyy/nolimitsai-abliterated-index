/*
 * data.js — static data for the Abliterated & Uncensored Model Index.
 *
 * Provenance: normalized from ../../data/graph.json (NoLimitsAI public catalog
 * normalization, schema 1.0.0, generated 2026-12-23). Source:
 * https://nolimitsai.net/models.json
 *
 * Rules honored here:
 * - Only records with uncensored === true are included (8 of 49 catalog models).
 * - Capability labels (tools / vision / streaming) are preserved verbatim.
 * - Unknown values stay null and are displayed as "Unknown".
 * - Prices are shown exactly as recorded in the catalog snapshot; nothing is
 *   re-derived, rounded, or invented.
 */
"use strict";

window.ABLITERATED_INDEX_DATA = {
  meta: {
    title: "Abliterated & Uncensored Model Index",
    schema_version: "1.0.0",
    catalog_generated_at: "2026-12-23",
    source_url: "https://nolimitsai.net/models.json",
    source_sha256: "ce7e7c24e98435c81dc1893b51f333f695b14adb3b6b95f84e24fada59df6944",
    source_model_count: 49,
    uncensored_model_count: 8,
    maintainer: {
      name: "NoLimitsAI",
      url: "https://nolimitsai.net",
      commercial_interest: true,
      disclosure:
        "Maintained from NoLimitsAI's public catalog. NoLimitsAI is a commercial provider included in this data; inclusion is not independent endorsement."
    },
    methodology:
      "First-party public catalog normalization only. No independent model-identity, quality, uptime or price-verification claim is implied. Unknown values are null. Capability labels are preserved verbatim."
  },

  models: [
    {
      "id": "glm-5.3-abliterated",
      "name": "GLM-5.3 Abliterated",
      "family": "glm",
      "family_name": "GLM",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 1.2,
          "cached_input_per_million": 0.375,
          "output_per_million": 1.2,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "supported",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/glm-5.3-abliterated",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214-abliterated",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated",
      "family": "deepseek",
      "family_name": "DeepSeek",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 0.225,
          "cached_input_per_million": 0.075,
          "output_per_million": 0.225,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/deepseek-v4.1-flash-1214-abliterated",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "deepseek-v4.1-flash-1214-abliterated-fast",
      "name": "DeepSeek V4.1 Flash 1214 Abliterated Fast",
      "family": "deepseek",
      "family_name": "DeepSeek",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 1.05,
          "cached_input_per_million": 0.24,
          "output_per_million": 1.05,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 128000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/deepseek-v4.1-flash-1214-abliterated-fast",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "kimi-k3.1-pro-abliterated",
      "name": "Kimi K3.1 Pro Abliterated",
      "family": "kimi",
      "family_name": "Kimi",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 2.1,
          "cached_input_per_million": 0.21,
          "output_per_million": 4.2,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": null,
      "zdr": true,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/kimi-k3.1-pro-abliterated",
        "pricing_checked_at": "2026-12-20",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "qwen4-abliterated",
      "name": "Qwen4 Abliterated",
      "family": "qwen",
      "family_name": "Qwen",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 0.375,
          "cached_input_per_million": 0.0375,
          "output_per_million": 2.25,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/qwen4-abliterated",
        "pricing_checked_at": "2026-12-20",
        "pricing_evidence": "observed_flat"
      }
    },
    {
      "id": "glm-5.3-uncensored",
      "name": "GLM-5.3 Uncensored",
      "family": "glm",
      "family_name": "GLM",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 0.075,
          "cached_input_per_million": 0.015,
          "output_per_million": 0.075,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 1000000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/glm-5.3-uncensored",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "glm-5.3-flash-uncensored",
      "name": "GLM-5.3 Flash Uncensored",
      "family": "glm",
      "family_name": "GLM",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 0.0375,
          "cached_input_per_million": 0.00375,
          "output_per_million": 0.0375,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 128000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/glm-5.3-flash-uncensored",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    },
    {
      "id": "deepseek-v4-pro-uncensored",
      "name": "DeepSeek V4 Pro Uncensored",
      "family": "deepseek",
      "family_name": "DeepSeek",
      "pricing_tiers": [
        {
          "minimum_prompt_tokens": 0,
          "input_per_million": 0.375,
          "cached_input_per_million": 0.075,
          "output_per_million": 0.375,
          "currency": "USD",
          "basis": "prompt_tokens_including_cache",
          "scope": "whole_request"
        }
      ],
      "context_tokens": 256000,
      "zdr": false,
      "uncensored": true,
      "routes": ["api", "cli", "web_chat"],
      "capabilities": {
        "tools": "unverified",
        "vision": "unsupported",
        "streaming": "supported"
      },
      "evidence": {
        "source_url": "https://nolimitsai.net/models.json",
        "model_url": "https://nolimitsai.net/models/deepseek-v4-pro-uncensored",
        "pricing_checked_at": "2026-11-09",
        "pricing_evidence": "unverified"
      }
    }
  ]
};