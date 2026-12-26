<p align="center">
  <a href="./README.md">English</a> &nbsp;·&nbsp; <a href="./README.zh-CN.md">简体中文</a> &nbsp;·&nbsp; <a href="./README.zh-TW.md">繁體中文</a> &nbsp;·&nbsp; <a href="./README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="./README.ko.md">한국어</a><br>
  <a href="./README.es.md">Español</a> &nbsp;·&nbsp; <a href="./README.fr.md">Français</a> &nbsp;·&nbsp; <a href="./README.de.md">Deutsch</a> &nbsp;·&nbsp; <a href="./README.ru.md">Русский</a> &nbsp;·&nbsp; <strong>Português</strong>
</p>

# IINA Marks

Marque um momento com **B**, ou pressione **I** e **O** para salvar uma faixa enquanto assiste a um vídeo local no [IINA](https://iina.io/). Adicione notas mais tarde e passe apenas o JSON ou CSV desse vídeo para um editor ou um script.

[Baixe o plugin](https://github.com/VailElla/iina-marks/releases/latest/download/iina-marks.iinaplgz)

## Instalar

Em IINA Settings → Plugins, instale a partir do GitHub usando `VailElla/iina-marks`. Alternativamente, abra o arquivo `.iinaplgz` baixado com IINA. Ative **IINA Marks** e reabra seu vídeo. Testado com IINA 1.5.2 em Apple Silicon. Não são necessários ferramentas adicionais.

| Chave | Ação |
| --- | --- |
| B | Salvar um ponto imediatamente |
| I | Iniciar uma área |
| O | Encerrar a área em uma posição posterior |
| J / K | Ir para a marca anterior ou seguinte e continuar do outro lado ao chegar ao fim da lista |
| Control + M | Abrir a barra lateral Marcas |

Pressione as teclas de letra sem Shift. Todas as ações estão disponíveis no menu do Plugin. Para evitar conflitos com outro plugin, altere os nomes das teclas mpv nas preferências do plugin ou insira `none`, depois reinicie o IINA.

## Revisão e exportação

Clique em um horário na barra lateral para acessá-lo. **Nota** substitui a nota naquela linha. Use **×** para remover uma marca após confirmação. Pontos podem ser adicionados dentro de um intervalo. Conclua ou cancele um intervalo aberto antes de exportar.

Clique em **JSON** ou **CSV** na parte inferior da barra lateral. Para `Interview.mp4`, o plugin cria `Interview.json` ou `Interview.csv` ao lado da fonte. Os nomes de arquivo existentes recebem um sufixo numérico. O diretório deve ser gravável. Cada exportação inclui o nome do arquivo e apenas as marcações desse vídeo, em ordem cronológica. Use JSON para preservar o texto das notas exatamente. O CSV adiciona um apóstrofo antes de texto semelhante a fórmulas para leitores de planilhas.

```json
{
  "version": 1,
  "video": "Interview.mp4",
  "unit": "seconds",
  "marks": [
    {"id":"a","type":"point","start":18.25,"end":null,"note":"Check spelling"},
    {"id":"b","type":"range","start":42.3,"end":69.8,"note":"Opening answer"}
  ]
}
```

## Armazenamento e privacidade

Marcas e intervalos inacabados são salvos automaticamente no diretório de dados local do plugin, indexados pelo caminho de arquivo absoluto. Mover ou renomear um vídeo quebra a associação. Exporte primeiro. Substituir um vídeo no mesmo caminho reutiliza suas marcas. As exportações omitem o caminho pai. São arquivos de transferência manual e não podem ser importados nesta versão.

O plugin utiliza a exibição na tela e o acesso a arquivos do IINA para armazenamento local e exportações. Ele não faz solicitações de rede, não executa comandos externos e nunca grava no vídeo. Notas e nomes de arquivos podem conter informações privadas. Revise-as antes de compartilhar.

## Desenvolvimento

Execute `node --test test.js` com Node.js 22 ou posterior. Execute `./package.sh` no macOS para construir o arquivo de release. O próprio plugin usa JavaScript e HTML simples. Para verificar a reprodução, use um vídeo descartável, marque dois pontos e um intervalo na tela inteira, adicione uma nota, reabra, navegue e compare ambos os exportes.

A convenção de navegação J/K foi inspirada em [Bookmarks Pro](https://github.com/aminozuur/iina-bookmarks-pro). Este plugin foi desenvolvido independentemente com OpenAI Codex. Licenciado sob a [Licença MIT](LICENSE).
