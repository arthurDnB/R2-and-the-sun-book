# Auditoria independente da narração de Arthur

## Resultado

Analisei as 72 páginas e os 132 intervalos de frase nas três gravações contínuas originais. A versão recomendada corrige **168 limites em 65 páginas**. Isso inclui uniformizar 31 transições que tinham sobreposição. A página 6 aprovada permanece em **42.650–44.210 s da parte 1**. Os vídeos de **62 páginas** têm pelo menos um corte externo diferente e devem ser renderizados novamente. Mudanças internas alteram também as legendas e o botão de frase. Esta auditoria não alterou o site, os MP4 ou as gravações.

O JSON `reviewed-timings.json` é um substituto no formato da fonte. Cada item é `[índice da faixa a partir de zero, início em segundos, fim exclusivo em segundos]`. SHA-256 da versão recomendada: `e3787e3db230efd288f28e6f240351f568f14b23bdf8f918f8cf9c58f470b15d`. O arquivo `timing-audit.json` documenta página, frase, valor original, baseline já corrigido da p. 6, proposta, faixa de silêncio, validação dos MP4, decisão e grau de confiança.

## Como conferi

1. Decodificação local dos três MP3 completos em PCM mono, 16 kHz. A unidade é o segundo desde o início do respectivo MP3, nunca o tempo relativo de um MP4.
2. Reconhecimento Vosk/PT de cada gravação contínua em duas passagens, livre e com vocabulário do texto da carta. As duas compartilham o mesmo modelo acústico. Alinhamento em sequência ao texto original. Palavras não reconhecidas não foram completadas nem usadas como prova. Um segundo modelo Whisper.cpp, base multilíngue em português, conferiu localmente sete trechos específicos. Nada da carta ou dos áudios foi enviado para serviços de transcrição. Não houve escuta humana.
3. Medição acústica em quadros de 5 ms, acima de 90 Hz, com suavização mediana de cinco quadros. Uma pausa candidata tem RMS mediana inferior a −48 dBFS por pelo menos 95 ms. Para qualificar como separação entre frases, a pausa precisa coincidir com o contexto das palavras do lado anterior e do seguinte, ou uma âncora lexical forte e uma única opção acústica plausível. Não tratei o silêncio entre duas sílabas como separação entre frases.
4. Para perdas ou vazamentos ≥15 ms, a proposta desloca o corte para dentro da pausa corroborada. Primeiro e último ponto de cada gravação tiveram análise separada. No fim das partes 1 e 2, os marcadores além do comprimento real foram limitados ao PCM efetivamente decodificado. Casos de margem muito pequena sem perda demonstrada aparecem como opções de segurança, separadas da recomendação.
5. Nos 72 vídeos existentes comparei por correlação o áudio AAC com o MP3 contínuo. Três janelas de maior energia em terços diferentes, em busca de ±3 s. As medianas recuperaram o início esperado em todos os 72, com erro de até 1 ms. A menor mediana de correlação foi 0.921. Isso prova que o vídeo usava o trecho indicado; por si só não prova que a marcação linguística fosse correta.
6. As 31 sobreposições residuais tiveram inspeção individual. Em 18 tanto o fim como o início candidatos caíam na pausa; em 13 ao menos um tocava ou passava levemente a retomada acústica. As novas fronteiras são exclusivas e ficam dentro da mesma pausa comprovada. Na vizinhança de ±15 ms de cada ponto a maior RMS suavizada foi −75 dBFS. Nenhuma sobreposição restante e nenhuma inversão de unidades.

## Exemplos e incerteza

* A página 66 tinha início de palavra completo antes da marca original. Na pág. 68 o ponto caiu dentro da pausa **posterior** à primeira palavra. A análise da amplitude apenas no instante do corte teria dado um falso negativo. A ancoragem lexical em ambas as passagens localizou a palavra perdida.
* Entre 68 e 69, a pausa real é 228.665–229.260 s da parte 3. A assinatura começa em seguida; o primeiro som já estava presente antes de 229.335 s. A nova separação preserva o nome.
* Pág. 15: contexto lexical identificado, mas o ataque inicial e uma possível inspiração são difíceis de separar. A proposta conserva ambos. Pág. 37: os reconhecedores divergem na primeira palavra escrita; a pausa anterior e o restante do trecho têm suporte inequívoco. Pág. 40: o primeiro sinal fraco pode ser respiração; o corte original 0.525 s foi mantido. Nos três P.S. o reconhecedor pode confundir as letras da abreviação; a pausa e o ataque do rótulo são audíveis no sentido acústico, não se inferiu pronúncia pela pontuação.
* A segurança da posição na pausa é distinta da confiança na identificação exata de cada fonema. Há 28 margens opcionais de menos de 25 ms que não integram o JSON recomendado. A confirmação perceptiva definitiva de pronúncias incomuns depende de Arthur ou de uma escuta humana autorizada.

## Últimas páginas

| Página | Gravação (1–3) | Intervalos das frases em segundos |
|---|---:|---|
| 6 | 1 | 42.650–44.210 |
| 68 | 3 | 226.770–228.775 |
| 69 | 3 | 229.165–232.190 |
| 70 | 3 | 233.860–237.390 · 237.540–241.870 · 242.110–250.510 |
| 71 | 3 | 251.190–258.940 · 259.190–263.710 |
| 72 | 3 | 263.990–271.765 · 272.125–277.280 |

## Contraprova pós-implementação

Use a mesma lista recomendada para a narração, legendas HTML e MP4. Ao converter um intervalo para tempo relativo do vídeo, subtraia o início da página uma única vez. Para cada página reexportada confira início contra o original, duração até a última frase, sincronia de duas ou três janelas AAC/MP3 e visibilidade da legenda em transições com fim exclusivo. Guarde o ZIP original sem modificações.

## Resultado da implementação

A edição aplica estes intervalos na leitura de frases e páginas, nas legendas em inglês e nos vídeos. Os áudios dos 72 vídeos finais foram comparados às três gravações originais. O menor coeficiente de correlação das janelas verificadas foi 0,977. Os 72 vídeos incorporados no HTML offline coincidem byte a byte com os do site.
