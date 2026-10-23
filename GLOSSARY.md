# Taxímetro

Este contexto calcula o preço pontual de corridas de táxi a partir de suas condições tarifárias.

## Linguagem

**Taxímetro**:
O cálculo pontual do preço de uma corrida de táxi; não é o dispositivo físico nem um acumulador de corridas.
_Evitar_: aparelho, acumulador de corridas

**Tarifa**:
A forma de cálculo do preço de uma corrida de táxi, aplicável segundo as condições da corrida. Não é a taxa numérica por distância nem o preço final.
_Evitar_: preço da corrida, taxa por distância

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

**Fuso horário padrão**:
As condições temporais de uma corrida são avaliadas no fuso horário de São Paulo (`America/Sao_Paulo`) por padrão.
_Evitar_: fuso do processo, fuso da máquina executora

**Período noturno**:
O intervalo entre 22:00, inclusive, e 06:00, exclusivamente, no fuso horário padrão. É uma condição temporal para a aplicação de tarifas.
_Evitar_: madrugada, horário após as 22h

**Distância da corrida**:
A extensão percorrida em uma corrida, expressa em metros.
_Evitar_: quilômetros

**Preço da corrida**:
O valor calculado pelo taxímetro para uma corrida, expresso em centavos.
_Evitar_: valor em reais

**Taxa tarifária**:
O valor, em centavos por metro, que uma tarifa usa para calcular o preço da corrida.
_Evitar_: preço da corrida, tarifa
