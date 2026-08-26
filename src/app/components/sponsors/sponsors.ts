import { Component } from '@angular/core';

interface Sponsor {
  name: string;
  logo: string;
}

@Component({
  selector: 'app-sponsors',
  imports: [],
  templateUrl: './sponsors.html',
  styleUrl: './sponsors.css',
})
export class Sponsors {
  protected readonly sponsors: Sponsor[] = [
    { name: 'Rubinho Óculos & Consertos', logo: 'images/sponsors/rubinho-oculos.jpg' },
    { name: 'Dema Instrutor', logo: 'images/sponsors/dema-instrutor.jpg' },
    { name: 'JM Marcelão Materiais de Construção', logo: 'images/sponsors/jm-marcelao.jpg' },
    { name: 'Ótica Companhia dos Olhos', logo: 'images/sponsors/otica-companhia-dos-olhos.jpg' },
    { name: 'Elana Fisioterapia e Pilates', logo: 'images/sponsors/elana-fisioterapia.jpg' },
    { name: 'HM Express Transportes', logo: 'images/sponsors/hm-express.jpg' },
    { name: 'Salão Adriana e Fabão', logo: 'images/sponsors/salao-adriana-fabao.jpg' },
    { name: 'Multi Serve', logo: 'images/sponsors/multi-serve.jpg' },
    { name: 'Areal HGF', logo: 'images/sponsors/areal-hgf.jpg' },
    { name: 'Alan Almeida Carnes Suínas', logo: 'images/sponsors/alan-almeida.jpg' },
    { name: 'Açougue Guache — Vaca Gorda', logo: 'images/sponsors/acougue-guache.jpg' },
    { name: 'Marconi do Retiro Construção Civil', logo: 'images/sponsors/marconi-do-retiro.jpg' },
    { name: 'Lukinhas Frete', logo: 'images/sponsors/lukinhas-frete.jpg' },
    { name: 'Filhos de Paraíba', logo: 'images/sponsors/filhos-de-paraiba.jpg' },
    { name: 'Cleber Libarino', logo: 'images/sponsors/cleber-libarino.jpg' },
    { name: 'Rona Material de Construção', logo: 'images/sponsors/rona-material-construcao.jpg' },
    { name: 'Mateus Transportes', logo: 'images/sponsors/mateus-transportes.jpg' },
    { name: 'B12 Barbearia', logo: 'images/sponsors/b12-barbearia.jpg' },
    { name: 'Grupo Ladeia', logo: 'images/sponsors/grupo-ladeia.jpg' },
    { name: 'Comitiva Sistema Bruto', logo: 'images/sponsors/comitiva-sistema-bruto.jpg' },
    { name: 'Henrique & Jaburu', logo: 'images/sponsors/henrique-jaburu.jpg' },
    { name: 'Sacolão da Economia', logo: 'images/sponsors/sacolao-da-economia.jpg' },
    { name: 'Comix Usina de Concreto', logo: 'images/sponsors/comix-usina-concreto.jpg' },
    { name: 'Rei do Táxi', logo: 'images/sponsors/rei-do-taxi.jpg' },
    { name: 'Universo dos Biscoitos', logo: 'images/sponsors/universo-dos-biscoitos.jpg' },
    { name: 'Léo Gordo Material de Construção', logo: 'images/sponsors/leo-gordo.jpg' },
    { name: 'MB Móveis Planejados', logo: 'images/sponsors/mb-moveis-planejados.jpg' },
    { name: 'Loro Iluminações de Eventos', logo: 'images/sponsors/loro-iluminacoes.jpg' },
    { name: 'Stayle Acessórios', logo: 'images/sponsors/stayle-acessorios.jpg' },
    { name: 'Agropecuária Trancoso', logo: 'images/sponsors/agropecuaria-trancoso.jpg' },
    { name: 'Botelho Engenharia', logo: 'images/sponsors/botelho-engenharia.jpg' },
  ];
}
