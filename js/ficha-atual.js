/* Ficha da etapa atual. Gerado por scripts/aplicar-ficha.mjs a partir de fichas/etapa-NN.json: não edite à mão. */
export const FICHA_EMBUTIDA = {
 "etapa": 20,
 "versao": 3,
 "semanas": 6,
 "frequencia": "4–5x por semana",
 "fases_semanas": {
  "1": [
   1
  ],
  "2": [
   2,
   3,
   4,
   5,
   6
  ]
 },
 "progressao": {
  "unidade": "volta",
  "treinos_por_volta": 5,
  "voltas": 6,
  "fases_voltas": {
   "1": [
    1
   ],
   "2": [
    2,
    3,
    4,
    5,
    6
   ]
  },
  "limite_semanas": 8
 },
 "fases": {
  "1": {
   "A": {
    "foco": "Superior 1: Peito + Costas (bi-set) + Ombro lateral + Tríceps",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "4 min de esteira ou elíptico leve + 2 séries de aproximação no supino (12 reps a ~40% e 6 reps a ~70%)",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 4,
        "atividade": "esteira ou elíptico leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no supino (12 reps a ~40% e 6 reps a ~70%)"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Supino reto com barra",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −25% da carga",
      "series": 4,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Supino 30° com halteres",
      "prescricao": "3x8–10 · bi-set com a remada apoiada, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Remada com halteres apoiada no banco 30°",
      "prescricao": "3x10–12, peito apoiado no mesmo banco do supino · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "3x12–15 (na última: drop −30% até a falha) · bi-set com o tríceps francês",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco. Separe também um par mais leve para o drop da última série.",
      "metodo": [
       "Bi-set",
       "Drop-set"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Tríceps francês com halter",
      "prescricao": "3x10–12, sentado, descida até o alongamento máximo · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida até o alongamento máximo"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crossover cruzando à frente",
      "prescricao": "Myo-reps 2x: 1x12–15 de ativação + 3 mini-séries de 4–5 com 5 respirações entre elas",
      "series": 2,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Myo-reps",
      "tipo": "forca",
      "series_detalhe": [
       "12–15 + 3× 4–5",
       "12–15 + 3× 4–5"
      ],
      "tecnicas": [
       {
        "id": "myo-reps",
        "ativacao": "12–15 reps",
        "mini_series": 3,
        "mini_reps": "4–5 reps",
        "pausa_s": 15
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Tríceps corda",
      "prescricao": "Drop duplo 2x (10 reps / −10% até a falha / −10% até a falha)",
      "series": 2,
      "exec": 60,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10 reps / −10% até a falha / −10% até a falha",
       "10 reps / −10% até a falha / −10% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "todas",
        "quedas": 2,
        "reducao_pct": 10
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 na bike ou esteira inclinada, 8 min, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 8,
      "obs": "Se o tempo apertar, este bloco sai primeiro.",
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 8,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio manhã (opcional)",
      "prescricao": "Zona 2 em jejum: caminhada inclinada (8–12%, 5–6 km/h) ou bike, 30–35 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 35,
      "obs": "Opcional. Hidrate-se antes; interrompa se houver tontura ou mal-estar.",
      "carga": false,
      "janela": "manha",
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 35,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "4 min de esteira ou elíptico leve + 2 séries de aproximação no supino (12 reps a ~40% e 6 reps a ~70%)",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 4,
        "atividade": "esteira ou elíptico leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no supino (12 reps a ~40% e 6 reps a ~70%)"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Supino reto com barra",
      "prescricao": "Top + back-off: 2x6–8 pesado + 1x12–15 com −25%",
      "series": 3,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Supino 30° com halteres",
      "prescricao": "3x8–10 · bi-set com a remada apoiada, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Remada com halteres apoiada no banco 30°",
      "prescricao": "3x10–12, peito apoiado no mesmo banco do supino · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "2x12–15 (na última: drop −30% até a falha) · bi-set com o tríceps francês",
      "series": 2,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco. Separe também um par mais leve para o drop da última série.",
      "metodo": [
       "Bi-set",
       "Drop-set"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Tríceps francês com halter",
      "prescricao": "2x10–12, sentado, descida até o alongamento máximo · fecha o bi-set",
      "series": 2,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida até o alongamento máximo"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crossover cruzando à frente",
      "prescricao": "Myo-reps 1x: 1x12–15 de ativação + 3 mini-séries de 4–5 com 5 respirações entre elas",
      "series": 1,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Myo-reps",
      "tipo": "forca",
      "series_detalhe": [
       "12–15 + 3× 4–5"
      ],
      "tecnicas": [
       {
        "id": "myo-reps",
        "ativacao": "12–15 reps",
        "mini_series": 3,
        "mini_reps": "4–5 reps",
        "pausa_s": 15
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     }
    ],
    "express_nota": "Cardio fora do almoço: Zona 2 de 25–35 min de manhã (pode ser em jejum) ou no fim da tarde."
   },
   "B": {
    "foco": "Inferior 1: Quadríceps (ênfase) + Posterior + Panturrilha + Abdômen",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no primeiro composto",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no primeiro composto"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Hack machine",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −30%",
      "series": 4,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "voltas": [
       1
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Leg press 45°",
      "prescricao": "3x10–12 (na última: drop −30% até a falha)",
      "series": 3,
      "exec": 55,
      "descanso": 90,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Mesa ou cadeira flexora",
      "prescricao": "3x10–12 (na última: rest-pause falha / 10 s / falha)",
      "series": 3,
      "exec": 50,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Prefira a cadeira (sentado), se houver as duas.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · rest-pause"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "ultima",
        "pausa_s": 10,
        "blocos": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes-ultima"
      ]
     },
     {
      "nome": "Panturrilha no leg press",
      "prescricao": "3x12–15 com 2 s de pausa no alongamento",
      "series": 3,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Abdômen: elevação de pernas na paralela + prancha",
      "prescricao": "3 voltas: 12–15 reps + 45 s de prancha no chão, ao lado da paralela",
      "series": 3,
      "exec": 90,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 45,
        "por_lado": false
       },
       {
        "id": "bi-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 na bike (baixo impacto), 8 min, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 8,
      "obs": "Dia de pernas: só Zona 2 de baixo impacto. Se o tempo apertar, sai primeiro.",
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 8,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no primeiro composto",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no primeiro composto"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Hack machine",
      "prescricao": "3x6–8 pesado",
      "series": 3,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "voltas": [
       1
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Leg press 45°",
      "prescricao": "3x10–12 (na última: drop −30% até a falha)",
      "series": 3,
      "exec": 55,
      "descanso": 90,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Mesa ou cadeira flexora",
      "prescricao": "2x10–12 (na última: rest-pause falha / 10 s / falha)",
      "series": 2,
      "exec": 50,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Prefira a cadeira (sentado), se houver as duas.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12 · rest-pause"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "ultima",
        "pausa_s": 10,
        "blocos": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes-ultima"
      ]
     },
     {
      "nome": "Panturrilha no leg press",
      "prescricao": "2x12–15 com 2 s de pausa no alongamento",
      "series": 2,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Abdômen: elevação de pernas na paralela + prancha",
      "prescricao": "2 voltas: 12–15 reps + 45 s de prancha no chão, ao lado da paralela",
      "series": 2,
      "exec": 90,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 45,
        "por_lado": false
       },
       {
        "id": "bi-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express_nota": "Sem cardio no express. Em dia de pernas, só Zona 2 de baixo impacto em outra janela."
   },
   "C": {
    "foco": "Superior 2: Costas + Peito e Posterior de ombro (bi-set) + Bíceps",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "Mobilidade de ombro + 3 min de remo leve + 2 séries de aproximação na remada curvada",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 4,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 3,
        "atividade": "mobilidade de ombro + remo leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação na remada curvada"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Remada curvada com barra supinada",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −25%",
      "series": 4,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Puxada triângulo",
      "prescricao": "3x10–12",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Puxada aberta pronada",
      "prescricao": "Rest-pause 2x (falha / 10 s / falha / 10 s / falha)",
      "series": 2,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Mesma máquina da puxada triângulo: só troque o pegador.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "falha / 10 s / falha / 10 s / falha",
       "falha / 10 s / falha / 10 s / falha"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "todas",
        "pausa_s": 10,
        "blocos": 3
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Supino reto com halteres",
      "prescricao": "3x10–12 · bi-set com o crucifixo invertido, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crucifixo invertido com halteres",
      "prescricao": "3x12–15, sentado na ponta do banco com o tronco inclinado · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Rosca direta com halteres",
      "prescricao": "Escada 3/7 2x: 3-4-5-6-7 reps com 15 s entre os degraus; 2 min 30 s entre as escadas",
      "series": 2,
      "exec": 140,
      "descanso": 150,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Carga em que você falharia entre 10 e 12 reps. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Escada 3/7",
      "tipo": "forca",
      "series_detalhe": [
       "3-4-5-6-7",
       "3-4-5-6-7"
      ],
      "tecnicas": [
       {
        "id": "micro-pausas",
        "aplica": "todas",
        "blocos": [
         {
          "reps": "3 reps",
          "pausa_s": 15
         },
         {
          "reps": "4 reps",
          "pausa_s": 15
         },
         {
          "reps": "5 reps",
          "pausa_s": 15
         },
         {
          "reps": "6 reps",
          "pausa_s": 15
         },
         {
          "reps": "7 reps"
         }
        ]
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Rosca martelo com halteres",
      "prescricao": "2x10–12",
      "series": 2,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cardio manhã (opcional)",
      "prescricao": "Zona 2 em jejum: caminhada inclinada ou bike, 30–35 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 35,
      "obs": "Opcional. Próximo treino é de pernas: nada de corrida nem intervalado hoje à tarde.",
      "carga": false,
      "janela": "manha",
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 35,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "Mobilidade de ombro + 3 min de remo leve + 2 séries de aproximação na remada curvada",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 4,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 3,
        "atividade": "mobilidade de ombro + remo leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação na remada curvada"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Remada curvada com barra supinada",
      "prescricao": "Top + back-off: 2x6–8 pesado + 1x12–15 com −25%",
      "series": 3,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Puxada triângulo",
      "prescricao": "3x10–12",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Supino reto com halteres",
      "prescricao": "3x10–12 · bi-set com o crucifixo invertido, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crucifixo invertido com halteres",
      "prescricao": "3x12–15, sentado na ponta do banco com o tronco inclinado · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Rosca direta com halteres",
      "prescricao": "Escada 3/7 2x: 3-4-5-6-7 reps com 15 s entre os degraus; 2 min 30 s entre as escadas",
      "series": 2,
      "exec": 140,
      "descanso": 150,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Carga em que você falharia entre 10 e 12 reps. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Escada 3/7",
      "tipo": "forca",
      "series_detalhe": [
       "3-4-5-6-7",
       "3-4-5-6-7"
      ],
      "tecnicas": [
       {
        "id": "micro-pausas",
        "aplica": "todas",
        "blocos": [
         {
          "reps": "3 reps",
          "pausa_s": 15
         },
         {
          "reps": "4 reps",
          "pausa_s": 15
         },
         {
          "reps": "5 reps",
          "pausa_s": 15
         },
         {
          "reps": "6 reps",
          "pausa_s": 15
         },
         {
          "reps": "7 reps"
         }
        ]
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     }
    ],
    "express_nota": "Puxada aberta e rosca martelo saem do express."
   },
   "D": {
    "foco": "Inferior 2: Posterior e Glúteo (ênfase) + Quadríceps + Ombros + Trapézio",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no stiff",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no stiff"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Stiff com barra",
      "prescricao": "4x8–10, descida de 3 s",
      "series": 4,
      "exec": 45,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Cadência controlada",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida de 3 s"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Afundo com halteres",
      "prescricao": "3x10 por perna, passo longo",
      "series": 3,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "10 por perna",
       "10 por perna",
       "10 por perna"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cadeira extensora",
      "prescricao": "3x12–15 com 1 s de pico de contração",
      "series": 3,
      "exec": 45,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pico de contração"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Desenvolvimento com halteres",
      "prescricao": "3x8–10",
      "series": 3,
      "exec": 40,
      "descanso": 90,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "3x15–20 (na última: parciais até a falha) · bi-set com o encolhimento",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set com halteres no mesmo lugar: deixe os dois pares ao lado e vá direto ao encolhimento.",
      "metodo": [
       "Bi-set",
       "Parciais"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "15–20",
       "15–20",
       "15–20 · parciais até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "parciais",
        "aplica": "ultima",
        "reps": "até a falha",
        "descricao": "metade inicial do movimento"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Encolhimento com halteres",
      "prescricao": "3x12, 1 s de pausa no alto · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "12",
       "12",
       "12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pausa no alto"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Panturrilha em pé",
      "prescricao": "3x10–12 com 2 s de pausa no alongamento",
      "series": 3,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Sai primeiro se o tempo apertar.",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no stiff",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no stiff"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Stiff com barra",
      "prescricao": "3x8–10, descida de 3 s",
      "series": 3,
      "exec": 45,
      "descanso": 100,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "metodo": "Cadência controlada",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida de 3 s"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cadeira extensora",
      "prescricao": "2x12–15 com 1 s de pico de contração",
      "series": 2,
      "exec": 45,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pico de contração"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Desenvolvimento com halteres",
      "prescricao": "3x8–10",
      "series": 3,
      "exec": 40,
      "descanso": 90,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "2x15–20 (na última: parciais até a falha) · bi-set com o encolhimento",
      "series": 2,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Bi-set com halteres no mesmo lugar: deixe os dois pares ao lado e vá direto ao encolhimento.",
      "metodo": [
       "Bi-set",
       "Parciais"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "15–20",
       "15–20 · parciais até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "parciais",
        "aplica": "ultima",
        "reps": "até a falha",
        "descricao": "metade inicial do movimento"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Encolhimento com halteres",
      "prescricao": "2x12, 1 s de pausa no alto · fecha o bi-set",
      "series": 2,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19. Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "12",
       "12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pausa no alto"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     }
    ],
    "express_nota": "Afundo sai do express. Dia de pernas: só Zona 2 de baixo impacto em outra janela."
   },
   "E": {
    "foco": "Cardio (Zona 2 ou intervalado longo) + Core",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "Caminhada leve progressiva",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 5,
        "zona2": false
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 contínuo, 30 min: esteira inclinada (8–12%) ou bike, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 30,
      "obs": "",
      "voltas": [
       1
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 30,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Core: roda abdominal + abdominal remador + prancha lateral",
      "prescricao": "3 voltas: 10 reps + 15 reps + 30 s por lado, tudo no colchonete",
      "series": 3,
      "exec": 150,
      "descanso": 45,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 30,
        "por_lado": true
       },
       {
        "id": "tri-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "Caminhada leve progressiva",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 5,
        "zona2": false
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 contínuo, 20 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 20,
      "obs": "",
      "voltas": [
       1
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 20,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Core: roda abdominal + abdominal remador + prancha lateral",
      "prescricao": "2 voltas: 10 reps + 15 reps + 30 s por lado, tudo no colchonete",
      "series": 2,
      "exec": 150,
      "descanso": 45,
      "bloco": 1,
      "obs": "Volta de calibração: pare 1–2 reps antes da falha nas técnicas e comece cerca de 10% abaixo das últimas cargas da Etapa 19.",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 30,
        "por_lado": true
       },
       {
        "id": "tri-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express_nota": "Faça o restante do cardio (10–15 min de Zona 2) no fim da tarde, se puder."
   }
  },
  "2": {
   "A": {
    "foco": "Superior 1: Peito + Costas (bi-set) + Ombro lateral + Tríceps",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "4 min de esteira ou elíptico leve + 2 séries de aproximação no supino (12 reps a ~40% e 6 reps a ~70%)",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 4,
        "atividade": "esteira ou elíptico leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no supino (12 reps a ~40% e 6 reps a ~70%)"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Supino reto com barra",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −25% da carga",
      "series": 4,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Supino 30° com halteres",
      "prescricao": "3x8–10 · bi-set com a remada apoiada, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Remada com halteres apoiada no banco 30°",
      "prescricao": "3x10–12, peito apoiado no mesmo banco do supino · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "3x12–15 (na última: drop −30% até a falha) · bi-set com o tríceps francês",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Bi-set no mesmo banco. Separe também um par mais leve para o drop da última série.",
      "metodo": [
       "Bi-set",
       "Drop-set"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Tríceps francês com halter",
      "prescricao": "3x10–12, sentado, descida até o alongamento máximo · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida até o alongamento máximo"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crossover cruzando à frente",
      "prescricao": "Myo-reps 2x: 1x12–15 de ativação + 3 mini-séries de 4–5 com 5 respirações entre elas",
      "series": 2,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "",
      "metodo": "Myo-reps",
      "tipo": "forca",
      "series_detalhe": [
       "12–15 + 3× 4–5",
       "12–15 + 3× 4–5"
      ],
      "tecnicas": [
       {
        "id": "myo-reps",
        "ativacao": "12–15 reps",
        "mini_series": 3,
        "mini_reps": "4–5 reps",
        "pausa_s": 15
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Tríceps corda",
      "prescricao": "Drop duplo 2x (10 reps / −10% até a falha / −10% até a falha)",
      "series": 2,
      "exec": 60,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10 reps / −10% até a falha / −10% até a falha",
       "10 reps / −10% até a falha / −10% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "todas",
        "quedas": 2,
        "reducao_pct": 10
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 na bike ou esteira inclinada, 8 min, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 8,
      "obs": "Se o tempo apertar, este bloco sai primeiro.",
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 8,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio manhã (opcional)",
      "prescricao": "Zona 2 em jejum: caminhada inclinada (8–12%, 5–6 km/h) ou bike, 30–35 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 35,
      "obs": "Opcional. Hidrate-se antes; interrompa se houver tontura ou mal-estar.",
      "carga": false,
      "janela": "manha",
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 35,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "4 min de esteira ou elíptico leve + 2 séries de aproximação no supino (12 reps a ~40% e 6 reps a ~70%)",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 4,
        "atividade": "esteira ou elíptico leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no supino (12 reps a ~40% e 6 reps a ~70%)"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Supino reto com barra",
      "prescricao": "Top + back-off: 2x6–8 pesado + 1x12–15 com −25%",
      "series": 3,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Supino 30° com halteres",
      "prescricao": "3x8–10 · bi-set com a remada apoiada, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Remada com halteres apoiada no banco 30°",
      "prescricao": "3x10–12, peito apoiado no mesmo banco do supino · fecha o bi-set",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "2x12–15 (na última: drop −30% até a falha) · bi-set com o tríceps francês",
      "series": 2,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Bi-set no mesmo banco. Separe também um par mais leve para o drop da última série.",
      "metodo": [
       "Bi-set",
       "Drop-set"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Tríceps francês com halter",
      "prescricao": "2x10–12, sentado, descida até o alongamento máximo · fecha o bi-set",
      "series": 2,
      "exec": 45,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida até o alongamento máximo"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crossover cruzando à frente",
      "prescricao": "Myo-reps 1x: 1x12–15 de ativação + 3 mini-séries de 4–5 com 5 respirações entre elas",
      "series": 1,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "",
      "metodo": "Myo-reps",
      "tipo": "forca",
      "series_detalhe": [
       "12–15 + 3× 4–5"
      ],
      "tecnicas": [
       {
        "id": "myo-reps",
        "ativacao": "12–15 reps",
        "mini_series": 3,
        "mini_reps": "4–5 reps",
        "pausa_s": 15
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     }
    ],
    "express_nota": "Cardio fora do almoço: Zona 2 de 25–35 min de manhã (pode ser em jejum) ou no fim da tarde."
   },
   "B": {
    "foco": "Inferior 1: Quadríceps (ênfase) + Posterior + Panturrilha + Abdômen",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no primeiro composto",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no primeiro composto"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Hack machine",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −30%",
      "series": 4,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "voltas": [
       2,
       4,
       6
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Agachamento livre",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −30%",
      "series": 4,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "voltas": [
       3,
       5
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Leg press 45°",
      "prescricao": "3x10–12 (na última: drop −30% até a falha)",
      "series": 3,
      "exec": 55,
      "descanso": 90,
      "bloco": 1,
      "obs": "",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Mesa ou cadeira flexora",
      "prescricao": "3x10–12 (na última: rest-pause falha / 10 s / falha)",
      "series": 3,
      "exec": 50,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Prefira a cadeira (sentado), se houver as duas.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · rest-pause"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "ultima",
        "pausa_s": 10,
        "blocos": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes-ultima"
      ]
     },
     {
      "nome": "Panturrilha no leg press",
      "prescricao": "3x12–15 com 2 s de pausa no alongamento",
      "series": 3,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Abdômen: elevação de pernas na paralela + prancha",
      "prescricao": "3 voltas: 12–15 reps + 45 s de prancha no chão, ao lado da paralela",
      "series": 3,
      "exec": 90,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 45,
        "por_lado": false
       },
       {
        "id": "bi-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 na bike (baixo impacto), 8 min, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 8,
      "obs": "Dia de pernas: só Zona 2 de baixo impacto. Se o tempo apertar, sai primeiro.",
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 8,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no primeiro composto",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no primeiro composto"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Hack machine",
      "prescricao": "3x6–8 pesado",
      "series": 3,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "voltas": [
       2,
       4,
       6
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Agachamento livre",
      "prescricao": "3x6–8 pesado",
      "series": 3,
      "exec": 40,
      "descanso": 110,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "voltas": [
       3,
       5
      ],
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Leg press 45°",
      "prescricao": "3x10–12 (na última: drop −30% até a falha)",
      "series": 3,
      "exec": 55,
      "descanso": 90,
      "bloco": 1,
      "obs": "",
      "metodo": "Drop-set",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12 · drop −30% até a falha"
      ],
      "tecnicas": [
       {
        "id": "drop",
        "aplica": "ultima",
        "quedas": 1,
        "reducao_pct": 30
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Mesa ou cadeira flexora",
      "prescricao": "2x10–12 (na última: rest-pause falha / 10 s / falha)",
      "series": 2,
      "exec": 50,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Prefira a cadeira (sentado), se houver as duas.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12 · rest-pause"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "ultima",
        "pausa_s": 10,
        "blocos": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes-ultima"
      ]
     },
     {
      "nome": "Panturrilha no leg press",
      "prescricao": "2x12–15 com 2 s de pausa no alongamento",
      "series": 2,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Abdômen: elevação de pernas na paralela + prancha",
      "prescricao": "2 voltas: 12–15 reps + 45 s de prancha no chão, ao lado da paralela",
      "series": 2,
      "exec": 90,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "12–15 reps + 45 s de prancha",
       "12–15 reps + 45 s de prancha"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 45,
        "por_lado": false
       },
       {
        "id": "bi-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express_nota": "Sem cardio no express. Em dia de pernas, só Zona 2 de baixo impacto em outra janela."
   },
   "C": {
    "foco": "Superior 2: Costas + Peito e Posterior de ombro (bi-set) + Bíceps",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "Mobilidade de ombro + 3 min de remo leve + 2 séries de aproximação na remada curvada",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 4,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 3,
        "atividade": "mobilidade de ombro + remo leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação na remada curvada"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Remada curvada com barra supinada",
      "prescricao": "Top + back-off: 3x6–8 pesado + 1x12–15 com −25%",
      "series": 4,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Puxada triângulo",
      "prescricao": "3x10–12",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 1,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Puxada aberta pronada",
      "prescricao": "Rest-pause 2x (falha / 10 s / falha / 10 s / falha)",
      "series": 2,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Mesma máquina da puxada triângulo: só troque o pegador.",
      "metodo": "Rest-pause",
      "tipo": "forca",
      "series_detalhe": [
       "falha / 10 s / falha / 10 s / falha",
       "falha / 10 s / falha / 10 s / falha"
      ],
      "tecnicas": [
       {
        "id": "rest-pause",
        "aplica": "todas",
        "pausa_s": 10,
        "blocos": 3
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Supino reto com halteres",
      "prescricao": "3x10–12 · bi-set com o crucifixo invertido, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crucifixo invertido com halteres",
      "prescricao": "3x12–15, sentado na ponta do banco com o tronco inclinado · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Rosca direta com halteres",
      "prescricao": "Escada 3/7 2x: 3-4-5-6-7 reps com 15 s entre os degraus; 2 min 30 s entre as escadas",
      "series": 2,
      "exec": 140,
      "descanso": 150,
      "bloco": 0.5,
      "obs": "Carga em que você falharia entre 10 e 12 reps. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Escada 3/7",
      "tipo": "forca",
      "series_detalhe": [
       "3-4-5-6-7",
       "3-4-5-6-7"
      ],
      "tecnicas": [
       {
        "id": "micro-pausas",
        "aplica": "todas",
        "blocos": [
         {
          "reps": "3 reps",
          "pausa_s": 15
         },
         {
          "reps": "4 reps",
          "pausa_s": 15
         },
         {
          "reps": "5 reps",
          "pausa_s": 15
         },
         {
          "reps": "6 reps",
          "pausa_s": 15
         },
         {
          "reps": "7 reps"
         }
        ]
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     },
     {
      "nome": "Rosca martelo com halteres",
      "prescricao": "2x10–12",
      "series": 2,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cardio manhã (opcional)",
      "prescricao": "Zona 2 em jejum: caminhada inclinada ou bike, 30–35 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 35,
      "obs": "Opcional. Próximo treino é de pernas: nada de corrida nem intervalado hoje à tarde.",
      "carga": false,
      "janela": "manha",
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 35,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "Mobilidade de ombro + 3 min de remo leve + 2 séries de aproximação na remada curvada",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 4,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 3,
        "atividade": "mobilidade de ombro + remo leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação na remada curvada"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Remada curvada com barra supinada",
      "prescricao": "Top + back-off: 2x6–8 pesado + 1x12–15 com −25%",
      "series": 3,
      "exec": 40,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Top + back-off",
      "tipo": "forca",
      "series_detalhe": [
       "6–8 · pesado",
       "6–8 · pesado",
       "12–15 · leve"
      ],
      "tecnicas": [
       {
        "id": "top-backoff",
        "reducao_pct": 25
       }
      ],
      "componentes": [
       "cargas-pesado-leve"
      ]
     },
     {
      "nome": "Puxada triângulo",
      "prescricao": "3x10–12",
      "series": 3,
      "exec": 45,
      "descanso": 75,
      "bloco": 1,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Supino reto com halteres",
      "prescricao": "3x10–12 · bi-set com o crucifixo invertido, no mesmo banco",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 1,
      "obs": "Bi-set no mesmo banco: deixe os halteres dos dois exercícios ao lado e vá direto ao próximo. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Crucifixo invertido com halteres",
      "prescricao": "3x12–15, sentado na ponta do banco com o tronco inclinado · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set antagonista",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Rosca direta com halteres",
      "prescricao": "Escada 3/7 2x: 3-4-5-6-7 reps com 15 s entre os degraus; 2 min 30 s entre as escadas",
      "series": 2,
      "exec": 140,
      "descanso": 150,
      "bloco": 0.5,
      "obs": "Carga em que você falharia entre 10 e 12 reps. Escolha baseada em evidência, ver Base científica. Dê feedback no fim da etapa.",
      "metodo": "Escada 3/7",
      "tipo": "forca",
      "series_detalhe": [
       "3-4-5-6-7",
       "3-4-5-6-7"
      ],
      "tecnicas": [
       {
        "id": "micro-pausas",
        "aplica": "todas",
        "blocos": [
         {
          "reps": "3 reps",
          "pausa_s": 15
         },
         {
          "reps": "4 reps",
          "pausa_s": 15
         },
         {
          "reps": "5 reps",
          "pausa_s": 15
         },
         {
          "reps": "6 reps",
          "pausa_s": 15
         },
         {
          "reps": "7 reps"
         }
        ]
       }
      ],
      "componentes": [
       "cargas-unica",
       "cronometro-partes"
      ]
     }
    ],
    "express_nota": "Puxada aberta e rosca martelo saem do express."
   },
   "D": {
    "foco": "Inferior 2: Posterior e Glúteo (ênfase) + Quadríceps + Ombros + Trapézio",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no stiff",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no stiff"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Stiff com barra",
      "prescricao": "4x8–10, descida de 3 s",
      "series": 4,
      "exec": 45,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Cadência controlada",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida de 3 s"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Afundo com halteres",
      "prescricao": "3x10 por perna, passo longo",
      "series": 3,
      "exec": 70,
      "descanso": 75,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "10 por perna",
       "10 por perna",
       "10 por perna"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cadeira extensora",
      "prescricao": "3x12–15 com 1 s de pico de contração",
      "series": 3,
      "exec": 45,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pico de contração"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Desenvolvimento com halteres",
      "prescricao": "3x8–10",
      "series": 3,
      "exec": 40,
      "descanso": 90,
      "bloco": 1,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "3x15–20 (na última: parciais até a falha) · bi-set com o encolhimento",
      "series": 3,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Bi-set com halteres no mesmo lugar: deixe os dois pares ao lado e vá direto ao encolhimento.",
      "metodo": [
       "Bi-set",
       "Parciais"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "15–20",
       "15–20",
       "15–20 · parciais até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "parciais",
        "aplica": "ultima",
        "reps": "até a falha",
        "descricao": "metade inicial do movimento"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Encolhimento com halteres",
      "prescricao": "3x12, 1 s de pausa no alto · fecha o bi-set",
      "series": 3,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "12",
       "12",
       "12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pausa no alto"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Panturrilha em pé",
      "prescricao": "3x10–12 com 2 s de pausa no alongamento",
      "series": 3,
      "exec": 40,
      "descanso": 45,
      "bloco": 0.5,
      "obs": "Sai primeiro se o tempo apertar.",
      "tipo": "forca",
      "series_detalhe": [
       "10–12",
       "10–12",
       "10–12"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "2 s de pausa no alongamento"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "5 min de bike leve + 2 séries de aproximação no stiff",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "aquecimento",
        "minutos": 5,
        "atividade": "bike leve",
        "series_aproximacao": 2,
        "exercicio_aproximacao": "aproximação no stiff"
       }
      ],
      "componentes": [
       "fases-aquecimento"
      ]
     },
     {
      "nome": "Stiff com barra",
      "prescricao": "3x8–10, descida de 3 s",
      "series": 3,
      "exec": 45,
      "descanso": 100,
      "bloco": 1,
      "obs": "",
      "metodo": "Cadência controlada",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "descida de 3 s"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Cadeira extensora",
      "prescricao": "2x12–15 com 1 s de pico de contração",
      "series": 2,
      "exec": 45,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "12–15",
       "12–15"
      ],
      "tecnicas": [
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pico de contração"
       }
      ],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Desenvolvimento com halteres",
      "prescricao": "3x8–10",
      "series": 3,
      "exec": 40,
      "descanso": 90,
      "bloco": 1,
      "obs": "",
      "tipo": "forca",
      "series_detalhe": [
       "8–10",
       "8–10",
       "8–10"
      ],
      "tecnicas": [],
      "componentes": [
       "cargas-unica"
      ]
     },
     {
      "nome": "Elevação lateral com halteres",
      "prescricao": "2x15–20 (na última: parciais até a falha) · bi-set com o encolhimento",
      "series": 2,
      "exec": 45,
      "descanso": 15,
      "bloco": 0.5,
      "obs": "Bi-set com halteres no mesmo lugar: deixe os dois pares ao lado e vá direto ao encolhimento.",
      "metodo": [
       "Bi-set",
       "Parciais"
      ],
      "tipo": "forca",
      "series_detalhe": [
       "15–20",
       "15–20 · parciais até a falha"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 1
       },
       {
        "id": "parciais",
        "aplica": "ultima",
        "reps": "até a falha",
        "descricao": "metade inicial do movimento"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     },
     {
      "nome": "Encolhimento com halteres",
      "prescricao": "2x12, 1 s de pausa no alto · fecha o bi-set",
      "series": 2,
      "exec": 40,
      "descanso": 60,
      "bloco": 0.5,
      "obs": "Fecha o bi-set: descanse aqui e volte ao exercício anterior, sem sair do lugar.",
      "metodo": "Bi-set",
      "tipo": "forca",
      "series_detalhe": [
       "12",
       "12"
      ],
      "tecnicas": [
       {
        "id": "par-alternado",
        "posicao": 2
       },
       {
        "id": "cadencia",
        "aplica": "todas",
        "descricao": "1 s de pausa no alto"
       }
      ],
      "componentes": [
       "cargas-unica",
       "par-alternado"
      ]
     }
    ],
    "express_nota": "Afundo sai do express. Dia de pernas: só Zona 2 de baixo impacto em outra janela."
   },
   "E": {
    "foco": "Cardio (Zona 2 ou intervalado longo) + Core",
    "itens": [
     {
      "nome": "Aquecimento",
      "prescricao": "Caminhada leve progressiva",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 5,
        "zona2": false
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 contínuo, 30 min: esteira inclinada (8–12%) ou bike, 109–127 bpm, PSE 4–5",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 30,
      "obs": "",
      "voltas": [
       3,
       5
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 30,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Intervalado longo: 5x (3 min a 154–163 bpm / 2 min leve) + 3 min de desaquecimento, bike, remo ou esteira inclinada",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 28,
      "obs": "Sessão de alta intensidade da volta. Prefira bike ou remo: o próximo treino de pernas vem em 2 treinos.",
      "voltas": [
       2,
       4,
       6
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "intervalado",
        "rodadas": 5,
        "forte_s": 180,
        "leve_s": 120,
        "desaquecer_s": 180,
        "rotulo": "Intervalado"
       }
      ],
      "componentes": [
       "fases-intervalo"
      ]
     },
     {
      "nome": "Core: roda abdominal + abdominal remador + prancha lateral",
      "prescricao": "3 voltas: 10 reps + 15 reps + 30 s por lado, tudo no colchonete",
      "series": 3,
      "exec": 150,
      "descanso": 45,
      "bloco": 1,
      "obs": "",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 30,
        "por_lado": true
       },
       {
        "id": "tri-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express": [
     {
      "nome": "Aquecimento",
      "prescricao": "Caminhada leve progressiva",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 5,
      "obs": "",
      "carga": false,
      "tipo": "aquecimento",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 5,
        "zona2": false
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Zona 2 contínuo, 20 min, 109–127 bpm",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 20,
      "obs": "",
      "voltas": [
       3,
       5
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "continuo",
        "minutos": 20,
        "zona2": true
       }
      ],
      "componentes": [
       "fases-continuo"
      ]
     },
     {
      "nome": "Cardio",
      "prescricao": "Intervalado longo: 4x (3 min a 154–163 bpm / 2 min leve), bike ou remo",
      "series": 0,
      "exec": 0,
      "descanso": 0,
      "bloco": 20,
      "obs": "Sessão de alta intensidade da volta. Prefira bike ou remo: o próximo treino de pernas vem em 2 treinos.",
      "voltas": [
       2,
       4,
       6
      ],
      "carga": false,
      "tipo": "cardio",
      "tecnicas": [
       {
        "id": "intervalado",
        "rodadas": 4,
        "forte_s": 180,
        "leve_s": 120,
        "desaquecer_s": 0,
        "rotulo": "Intervalado"
       }
      ],
      "componentes": [
       "fases-intervalo"
      ]
     },
     {
      "nome": "Core: roda abdominal + abdominal remador + prancha lateral",
      "prescricao": "2 voltas: 10 reps + 15 reps + 30 s por lado, tudo no colchonete",
      "series": 2,
      "exec": 150,
      "descanso": 45,
      "bloco": 1,
      "obs": "",
      "carga": false,
      "tipo": "core",
      "series_detalhe": [
       "10 reps + 15 reps + 30 s por lado",
       "10 reps + 15 reps + 30 s por lado"
      ],
      "tecnicas": [
       {
        "id": "isometria",
        "segundos": 30,
        "por_lado": true
       },
       {
        "id": "tri-set"
       }
      ],
      "componentes": [
       "cronometro-segurar",
       "sem-carga"
      ]
     }
    ],
    "express_nota": "Faça o restante do cardio (10–15 min de Zona 2) no fim da tarde, se puder."
   }
  }
 },
 "orientacoes": [
  [
   "Sequência",
   "Siga A, B, C, D, E e volte ao A, sem ligar ao dia da semana. Treinando 4x, a semana seguinte começa de onde parou. Peito, costas, quadríceps, posterior, ombro lateral e panturrilha têm trabalho direto em dois treinos por volta."
  ],
  [
   "Contagem da etapa",
   "A etapa avança por treinos feitos: 6 voltas de A a E = 30 treinos, com limite de 8 semanas. Treino express conta normalmente."
  ],
  [
   "Fase 1, volta 1: calibração",
   "Os 5 primeiros treinos usam a mesma ficha, parando 1–2 reps antes da falha nas técnicas e começando cerca de 10% abaixo das últimas cargas da Etapa 19. O cardio da volta 1 é só Zona 2."
  ],
  [
   "Fase 2, voltas 2 a 6",
   "Top + back-off nos compostos principais, bi-sets antagonistas, myo-reps, rest-pause, drops e escada 3/7, com falha onde a ficha pede."
  ],
  [
   "Critério de falha",
   "Use uma carga em que a primeira falha aconteça entre 10 e 14 repetições nas séries de técnica. Nas séries pesadas de 6–8, termine com 0–1 rep na reserva."
  ],
  [
   "Progressão",
   "Completou todas as repetições da faixa com boa execução em 2 treinos seguidos: suba 2–5% (2–5 kg em compostos, 1–2 kg em isolados). Na escada 3/7: fechou as duas escadas inteiras, suba 1–2 kg por halter."
  ],
  [
   "Descanso",
   "75 s entre séries; 100–110 s nas séries pesadas dos compostos; no bi-set, só a troca de halteres entre os dois exercícios e o descanso depois do par."
  ],
  [
   "Aquecimento",
   "4–5 min de cardio leve e 2 séries de aproximação no primeiro exercício (12 reps com ~40% e 6 reps com ~70% da carga). Nunca corte."
  ],
  [
   "Se o tempo apertar",
   "Nesta ordem: tire o bloco de cardio do almoço, depois o último exercício de isolamento, depois uma série de cada isolado. Para dias de 40 min, use o express."
  ],
  [
   "Bi-sets",
   "Todos os bi-sets são feitos em um único lugar, com halteres. Separe os pares dos dois exercícios antes de começar. Se faltar halter, faça os exercícios em sequência normal com 75 s."
  ],
  [
   "Cardio por janela",
   "Almoço: Zona 2 de 8 min no fim de A e B, se sobrar tempo. Treino E: Zona 2 de 30 min nas voltas 1, 3 e 5 e intervalado longo nas voltas 2, 4 e 6. Manhã (opcional): Zona 2 em jejum de 30–35 min nos dias de A e C. Fim de tarde: Zona 2 livre, exceto na véspera de pernas (dias de A e C), em que só cabe caminhada leve."
  ],
  [
   "Zonas de FC",
   "Zona 2: 109–127 bpm, PSE 4–5. Intervalado longo: 154–163 bpm, PSE 7–8. HIIT curto: 163–172 bpm, PSE 8–9."
  ]
 ],
 "metodos": [
  [
   "Top + back-off",
   "Séries pesadas na faixa pedida (ex.: 3x6–8) e, depois, 1 série mais leve (−25 a −30% da carga) de 12–15 até perto da falha."
  ],
  [
   "Bi-set antagonista",
   "Dois exercícios de músculos opostos em sequência (ex.: empurrar e puxar). Os dois são feitos no mesmo banco, só com a troca de halteres; descanse depois do par. Cada exercício conta suas séries."
  ],
  [
   "Bi-set",
   "Dois exercícios seguidos sem descanso. Descanse depois do par."
  ],
  [
   "Escada 3/7",
   "Carga de 10–12 reps. Faça 3 reps, 15 s de pausa segurando o peso, 4 reps, 15 s, 5, 15 s, 6, 15 s, 7. Descanse 2 min 30 s e repita a escada. Cada escada conta uma série no app."
  ],
  [
   "Myo-reps",
   "1 série de ativação de 12–15 reps perto da falha, 5 respirações, mini-série de 4–5 reps, 5 respirações, repita até 3 mini-séries. Mesma carga. Conta uma série."
  ],
  [
   "Rest-pause",
   "Falha, 10 s, falha, 10 s, falha. Conta uma série. Carga fixa."
  ],
  [
   "Drop-set",
   "Faça as reps indicadas, reduza a carga no percentual pedido e vá até a falha sem descanso. Drop duplo = duas reduções."
  ],
  [
   "Parciais",
   "Depois da falha na amplitude completa, continue com repetições parciais na metade inicial do movimento até não conseguir mais."
  ],
  [
   "Cadência controlada",
   "Descida de 3 s, subida firme. Mantenha a cadência em todas as reps."
  ]
 ],
 "guia": {
  "Supino reto com barra": [
   "Escápulas encaixadas e pés firmes no chão.",
   "Barra desce na linha do peito, cotovelos a cerca de 60° do tronco.",
   "Back-off: tire 25% da carga e vá até perto da falha."
  ],
  "Puxada triângulo": [
   "Tronco levemente inclinado para trás, peito alto.",
   "Puxe o triângulo até o alto do peito levando os cotovelos para baixo.",
   "Volte até alongar as costas, sem soltar os ombros."
  ],
  "Supino reto com halteres": [
   "Halteres descem até a linha do peito, alongando o peitoral.",
   "Punhos sobre os cotovelos o tempo todo.",
   "Suba aproximando os halteres sem bater um no outro."
  ],
  "Crossover cruzando à frente": [
   "Polias na altura dos ombros, passo à frente.",
   "Traga as mãos à frente cruzando levemente na contração.",
   "Myo-reps: só 5 respirações entre as mini-séries."
  ],
  "Remada com halteres apoiada no banco 30°": [
   "Vire de frente para o banco, peito apoiado e pés firmes no chão.",
   "Puxe os cotovelos para trás em direção ao quadril, sem tirar o peito do banco.",
   "Desça até alongar bem as costas."
  ],
  "Crucifixo invertido com halteres": [
   "Sentado na ponta do banco, tronco inclinado à frente, halteres abaixo das pernas.",
   "Abra os braços até a linha dos ombros, cotovelos levemente flexionados.",
   "Carga leve: segure 1 s em cima e não use impulso."
  ],
  "Puxada aberta pronada": [
   "Pegada mais aberta que os ombros, peito alto.",
   "Puxe até o alto do peito levando os cotovelos para baixo.",
   "Rest-pause: mesma carga nas três partes, só 10 s entre elas."
  ],
  "Tríceps francês com halter": [
   "Sentado com apoio nas costas, halter seguro com as duas mãos atrás da cabeça.",
   "Desça até o alongamento máximo do tríceps, cotovelos apontando para cima.",
   "Estenda sem abrir muito os cotovelos."
  ],
  "Rosca direta com halteres": [
   "Em pé, cotovelos colados ao tronco, sem balançar.",
   "Escada 3/7: segure os halteres nas pausas de 15 s.",
   "Se a técnica quebrar no último degrau, a série termina ali."
  ],
  "Cadeira extensora": [
   "Ajuste o eixo da máquina na linha do joelho.",
   "Segure 1 s em cima, contraindo o quadríceps.",
   "Desça controlando, sem bater o peso."
  ],
  "Panturrilha no leg press": [
   "Só a ponta dos pés na plataforma, joelhos quase estendidos.",
   "Pausa de 2 s embaixo, no alongamento.",
   "Suba o máximo que conseguir e segure 1 s."
  ],
  "Afundo com halteres": [
   "Passo longo, tronco levemente inclinado à frente para pegar mais glúteo.",
   "Joelho de trás desce quase até o chão.",
   "Empurre com o calcanhar da perna da frente."
  ],
  "Stiff com barra": [
   "Joelhos levemente flexionados e fixos.",
   "Desça em 3 s levando o quadril para trás, barra rente às pernas.",
   "Pare quando sentir o alongamento máximo do posterior, sem arredondar a lombar."
  ],
  "Mesa ou cadeira flexora": [
   "Prefira a cadeira: sentado, o posterior trabalha mais alongado.",
   "Puxe até o máximo e segure meio segundo.",
   "Na última série: falha, 10 s, falha."
  ],
  "Desenvolvimento com halteres": [
   "Banco a 80–90°, halteres partindo da linha das orelhas.",
   "Suba sem travar os cotovelos.",
   "Não arqueie a lombar para empurrar."
  ],
  "Elevação lateral com halteres": [
   "Leve inclinação à frente, cotovelos levemente flexionados.",
   "Suba até a linha do ombro.",
   "Na última série, ao falhar, faça parciais na metade de baixo."
  ],
  "Abdômen: elevação de pernas na paralela + prancha": [
   "Suba as pernas sem balançar, enrolando o quadril no fim.",
   "Vá direto para a prancha no chão, abdômen e glúteos contraídos.",
   "Descanse 45 s entre as voltas."
  ],
  "Core: roda abdominal + abdominal remador + prancha lateral": [
   "Roda: vá só até onde consegue manter a lombar neutra.",
   "Remador: estenda e recolha pernas e tronco com controle.",
   "Prancha lateral: quadril alto, corpo em linha."
  ]
 },
 "cardio_notas": [
  "Zona 2: 109–127 bpm (PSE 4–5). Intervalado longo: 154–163 bpm (PSE 7–8). HIIT curto: 163–172 bpm (PSE 8–9).",
  "No máximo 2 sessões de alta intensidade por semana somando todas as janelas. Nesta etapa a sessão forte fica no treino E das voltas pares.",
  "Nos dias de B e D (pernas), só Zona 2 de baixo impacto (bike ou esteira inclinada), em qualquer janela.",
  "Dias de A e C vêm antes de pernas: nada de intervalado ou corrida no fim de tarde desses dias.",
  "Cardio da manhã em jejum: só Zona 2, com hidratação antes. Interrompa se houver tontura ou mal-estar.",
  "Prefira bike, remo, elíptico ou esteira inclinada à corrida."
 ],
 "express_dias": [
  1,
  2
 ],
 "express_alvo": 35,
 "normalizacao": {
  "versao": 1,
  "data": "2026-12-27",
  "fonte": "original.json",
  "revisado_por": "Claude (/normalize)"
 }
};
