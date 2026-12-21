# QA GastroCore CI

![GastroCore E2E CI](https://github.com/andre-w-dev/qa-gastrocore-ci/actions/workflows/qa-e2e.yml/badge.svg)

## Estratégia da Esteira (CI)
A esteira de Integração Contínua executa automaticamente os testes E2E em Playwright contra o ambiente público do GastroCore Lab a cada \`push\` ou \`pull_request\` na branch \`main\`, além de contar com execução noturna agendada (\`cron\` em UTC) e disparo manual (\`workflow_dispatch\`) com seleção de navegador.
Foram aplicadas boas práticas como controle de concorrência (\`concurrency\`), limite de tempo (\`timeout-minutes\`), execução em *matrix* (\`chromium\`, \`firefox\` e \`webkit\`) com \`fail-fast: false\`, *retries* em CI e publicação garantida dos relatórios HTML (\`if: always()\`) com retenção de 7 dias e resumo no Job Summary.

## Como executar localmente
\`\`\`bash
yarn install
yarn playwright test
yarn playwright show-report
\`\`\`
