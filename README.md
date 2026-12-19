# Meu IRA

**Seu desempenho acadêmico em um só lugar.**

O Meu IRA é uma aplicação gratuita para estudantes da Universidade Federal do Ceará (UFC), com foco no Campus de Quixadá. Organize disciplinas e semestres, acompanhe seu Índice de Rendimento Acadêmico (IRA) e importe seu histórico escolar do SIGAA.

> Seus dados acadêmicos ficam no navegador. O histórico em PDF é processado localmente, sem envio para um servidor do Meu IRA.

## Recursos

- **Importação de histórico:** leia o histórico escolar em PDF do SIGAA e organize automaticamente as disciplinas por período.
- **Gestão acadêmica:** cadastre semestres e disciplinas, com carga horária, nota e situação.
- **Acompanhamento do IRA:** consulte o IRA individual por semestre e no conjunto dos períodos cadastrados.
- **Comparação com o curso:** visualize estatísticas disponíveis e o percentil quando houver média e desvio padrão para comparação.
- **Backup local:** exporte seus dados em JSON, restaure um arquivo de backup ou limpe os dados salvos.
- **Temas claro e escuro:** escolha um tema ou siga a preferência do sistema operacional.

## Como usar

1. Abra a aplicação e importe um PDF do histórico escolar do SIGAA, ou adicione um semestre manualmente.
2. Confira as disciplinas importadas ou cadastre-as com nota, carga horária e situação acadêmica.
3. Consulte os indicadores e, quando disponíveis, compare seu desempenho com as estatísticas do curso.
4. Exporte um backup JSON periodicamente para manter uma cópia dos seus dados.

Se já houver semestres cadastrados, importar um histórico novo solicitará confirmação, pois os dados atuais serão substituídos.

## Cálculo do IRA

- **IRA semestral:** média das notas ponderada pela carga horária das disciplinas com nota e carga horária válidas.
- **IRA individual:** considera os períodos e as cargas horárias cadastradas, além do tratamento previsto para disciplinas trancadas.
- **Percentil:** apresentado quando há dados de média e desvio padrão do curso.

As regras são implementadas em [`src/utils/iraCalculator.ts`](src/utils/iraCalculator.ts). O **IRA Geral não está disponível no momento** e é mostrado como `—`.

## Privacidade e armazenamento

O Meu IRA não exige conta. Os dados acadêmicos são armazenados no `localStorage` do navegador e não são enviados a um backend da aplicação. A importação do PDF também é feita no próprio dispositivo.

Limpar os dados do navegador pode apagar seus registros. Use a opção **Exportar backup** para guardar uma cópia antes de trocar de dispositivo ou limpar o armazenamento.

## Executar localmente

### Requisitos

- Node.js
- Yarn

### Instalação

```bash
git clone https://github.com/UxieGu1/meu-ira.git
cd meu-ira
yarn install
yarn dev
```

O Vite informa no terminal o endereço local da aplicação.

### Comandos

| Comando             | Descrição                                                            |
| ------------------- | -------------------------------------------------------------------- |
| `yarn dev`          | Inicia o servidor de desenvolvimento.                                |
| `yarn build`        | Verifica os tipos TypeScript e gera a versão de produção em `dist/`. |
| `yarn preview`      | Serve localmente a versão gerada.                                    |
| `yarn typecheck`    | Executa a verificação de tipos.                                      |
| `yarn lint`         | Analisa o código com Oxlint.                                         |
| `yarn format`       | Formata os arquivos com Prettier.                                    |
| `yarn format:check` | Verifica a formatação sem modificar os arquivos.                     |

## Tecnologias

- React 19 e TypeScript
- Vite
- Tailwind CSS 4
- React Router
- PDF.js
- Lucide React e Font Awesome

## Estrutura do projeto

```text
src/
├── components/   # Interface organizada por funcionalidade
├── hooks/        # Estado e preferências da aplicação
├── pages/        # Páginas e composição das seções
├── services/     # Persistência e armazenamento
├── types/        # Tipos compartilhados
└── utils/        # Cálculos do IRA e importação de histórico
public/           # Recursos estáticos e inicialização do tema
```

## Contribuições

Contribuições são bem-vindas. Abra uma issue para relatar um problema ou propor uma melhoria. Para enviar código, crie uma branch, implemente a alteração e abra um pull request com uma descrição clara e as verificações executadas.

## Licença

Distribuído sob a licença [Apache 2.0](LICENSE).
