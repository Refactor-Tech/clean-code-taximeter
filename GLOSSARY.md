# Taxímetro

Este contexto calcula o preço pontual de corridas de táxi a partir de suas condições tarifárias.

## Linguagem

**Taxímetro**:
O cálculo pontual do preço de uma corrida de táxi; não é o dispositivo físico nem um acumulador de corridas.
_Evitar_: aparelho, acumulador de corridas

**Tarifa**:
A forma de cálculo do preço de uma corrida de táxi, aplicável segundo as condições da corrida. Não é a taxa numérica por distância nem o preço final.
_Evitar_: preço da corrida, taxa por distância

**Tarifa regular**:
A tarifa-base, candidata em todo trecho tarifável, inclusive quando há condições de domingo ou período noturno.
_Evitar_: tarifa exclusiva de dias úteis

**Domingo tarifável**:
O dia civil entre 00:00 de domingo, inclusive, e 00:00 de segunda-feira, exclusivamente, no fuso horário padrão.
_Evitar_: domingo no fuso do processo

**Seleção da tarifa mais cara**:
Quando mais de uma tarifa é aplicável a um trecho tarifável, o taxímetro usa somente aquela que produz o maior preço. As tarifas não se acumulam.
_Evitar_: acúmulo de tarifas, prioridade fixa de tarifa

**Trecho tarifável**:
A parte da distância de uma corrida percorrida sob as mesmas condições temporais de tarifação.
_Evitar_: corrida inteira, intervalo sem distância

**Precificação por trechos**:
O preço da corrida é a soma dos preços de seus trechos tarifáveis. Cada trecho é calculado com a tarifa mais cara aplicável naquele trecho.
_Evitar_: tarifa única para a corrida

**Distribuição uniforme de distância**:
Na ausência de leituras intermediárias, a distância de uma corrida é distribuída proporcionalmente à duração de cada trecho tarifável.
_Evitar_: distância concentrada em um momento, distribuição desconhecida

**Arredondamento do preço**:
O preço da corrida é arredondado para centavos somente após a soma dos preços de todos os trechos tarifáveis. Um total exatamente a meio centavo é arredondado para cima.
_Evitar_: arredondamento por trecho

**Fuso horário padrão**:
As condições temporais de uma corrida são avaliadas no fuso horário de São Paulo (`America/Sao_Paulo`) por padrão, a partir de momentos inequívocos da corrida.
_Evitar_: fuso do processo, fuso da máquina executora

**Intervalo da corrida**:
O período entre o início e o fim de uma corrida. O início é estritamente anterior ao fim, e o intervalo determina os trechos tarifáveis da corrida.
_Evitar_: data única da corrida

**Período noturno**:
O intervalo entre 22:00, inclusive, e 06:00, exclusivamente, no fuso horário padrão. É uma condição temporal para a aplicação de tarifas.
_Evitar_: madrugada, horário após as 22h

**Distância da corrida**:
A extensão percorrida em uma corrida, expressa em metros. É estritamente positiva e pode incluir frações de metro.
_Evitar_: quilômetros

**Preço da corrida**:
O valor calculado pelo taxímetro para uma corrida, expresso em centavos.
_Evitar_: valor em reais

**Taxa tarifária**:
O valor, em centavos por metro, que uma tarifa usa para calcular o preço da corrida.
_Evitar_: preço da corrida, tarifa

**Taxas tarifárias vigentes**:
A tarifa regular usa 2,1 centavos por metro; a de domingo, 3,0; e a noturna, 3,9.
_Evitar_: valores implícitos no código
