import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { 
  Star, MapPin, Phone, Mail, Briefcase, Calendar, 
  Search, Filter, User, Award, Clock, DollarSign
} from 'lucide-react';

const VitrineProfissionais = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [selectedAvailability, setSelectedAvailability] = useState('all');
  const [selectedRating, setSelectedRating] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [selectedProfessional, setSelectedProfessional] = useState(null);
  const [inviteData, setInviteData] = useState({
    projectName: '',
    location: '',
    startDate: '',
    description: '',
    budget: ''
  });

  // Dados simulados expandidos
  const profissionais = [
    {
      id: 1,
      nome: 'João Silva',
      profissao: 'Pedreiro',
      avatar: null,
      avaliacao: 4.8,
      totalAvaliacoes: 127,
      localizacao: 'São Paulo, SP',
      telefone: '(11) 99999-1234',
      email: 'joao.silva@email.com',
      projetosConcluidos: 45,
      disponibilidade: 'Disponível',
      precoMin: 200,
      precoMax: 300,
      unidadePreco: 'dia',
      especialidades: ['Alvenaria', 'Fundação', 'Acabamento'],
      descricao: 'Pedreiro experiente com mais de 10 anos de atuação em obras residenciais e comerciais.',
      certificacoes: ['NR-35', 'NR-18'],
      experiencia: '10+ anos',
      ultimoTrabalho: '2 dias atrás'
    },
    {
      id: 2,
      nome: 'Maria Santos',
      profissao: 'Arquiteta',
      avatar: null,
      avaliacao: 4.9,
      totalAvaliacoes: 89,
      localizacao: 'São Paulo, SP',
      telefone: '(11) 98888-6678',
      email: 'maria.santos@arquitetura.com',
      projetosConcluidos: 78,
      disponibilidade: 'Ocupada',
      precoMin: 150,
      precoMax: 200,
      unidadePreco: 'm²',
      especialidades: ['Projetos Residenciais', 'Design de Interiores', 'Sustentabilidade'],
      descricao: 'Arquiteta especializada em projetos sustentáveis e design contemporâneo.',
      certificacoes: ['CAU/SP', 'LEED AP'],
      experiencia: '8 anos',
      ultimoTrabalho: '1 semana atrás'
    },
    {
      id: 3,
      nome: 'Carlos Oliveira',
      profissao: 'Eletricista',
      avatar: null,
      avaliacao: 4.7,
      totalAvaliacoes: 156,
      localizacao: 'São Paulo, SP',
      telefone: '(11) 97777-9012',
      email: 'carlos.eletricista@email.com',
      projetosConcluidos: 92,
      disponibilidade: 'Disponível',
      precoMin: 180,
      precoMax: 250,
      unidadePreco: 'dia',
      especialidades: ['Instalações Residenciais', 'Automação', 'Energia Solar'],
      descricao: 'Eletricista qualificado com expertise em sistemas modernos e energia renovável.',
      certificacoes: ['NR-10', 'SEP'],
      experiencia: '12 anos',
      ultimoTrabalho: '1 dia atrás'
    },
    {
      id: 4,
      nome: 'Ana Costa',
      profissao: 'Pintora',
      avatar: null,
      avaliacao: 4.6,
      totalAvaliacoes: 73,
      localizacao: 'São Paulo, SP',
      telefone: '(11) 96666-3456',
      email: 'ana.pintora@email.com',
      projetosConcluidos: 34,
      disponibilidade: 'Disponível',
      precoMin: 120,
      precoMax: 180,
      unidadePreco: 'dia',
      especialidades: ['Pintura Residencial', 'Textura', 'Decorativa'],
      descricao: 'Pintora especializada em acabamentos de alta qualidade e técnicas decorativas.',
      certificacoes: ['NR-35'],
      experiencia: '6 anos',
      ultimoTrabalho: '3 dias atrás'
    },
    {
      id: 5,
      nome: 'Roberto Lima',
      profissao: 'Engenheiro Civil',
      avatar: null,
      avaliacao: 4.9,
      totalAvaliacoes: 201,
      localizacao: 'Rio de Janeiro, RJ',
      telefone: '(21) 99999-7890',
      email: 'roberto.engenheiro@email.com',
      projetosConcluidos: 156,
      disponibilidade: 'Disponível',
      precoMin: 300,
      precoMax: 500,
      unidadePreco: 'dia',
      especialidades: ['Estruturas', 'Fundações', 'Gerenciamento'],
      descricao: 'Engenheiro civil com vasta experiência em projetos estruturais e gerenciamento de obras.',
      certificacoes: ['CREA/RJ', 'PMP'],
      experiencia: '15+ anos',
      ultimoTrabalho: '1 semana atrás'
    },
    {
      id: 6,
      nome: 'Fernanda Souza',
      profissao: 'Designer de Interiores',
      avatar: null,
      avaliacao: 4.8,
      totalAvaliacoes: 94,
      localizacao: 'Belo Horizonte, MG',
      telefone: '(31) 98888-1122',
      email: 'fernanda.design@email.com',
      projetosConcluidos: 67,
      disponibilidade: 'Disponível',
      precoMin: 100,
      precoMax: 150,
      unidadePreco: 'm²',
      especialidades: ['Design Residencial', 'Comercial', 'Sustentável'],
      descricao: 'Designer de interiores focada em criar ambientes funcionais e esteticamente agradáveis.',
      certificacoes: ['ABD'],
      experiencia: '7 anos',
      ultimoTrabalho: '4 dias atrás'
    }
  ];

  const profissoes = ['all', ...new Set(profissionais.map(p => p.profissao))];
  const localizacoes = ['all', ...new Set(profissionais.map(p => p.localizacao))];

  // Filtros aplicados
  const profissionaisFiltrados = useMemo(() => {
    return profissionais.filter(profissional => {
      const matchSearch = searchTerm === '' || 
        profissional.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profissional.profissao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        profissional.especialidades.some(esp => esp.toLowerCase().includes(searchTerm.toLowerCase()));
      
      const matchProfession = selectedProfession === 'all' || profissional.profissao === selectedProfession;
      const matchLocation = selectedLocation === 'all' || profissional.localizacao === selectedLocation;
      const matchAvailability = selectedAvailability === 'all' || 
        (selectedAvailability === 'disponivel' && profissional.disponibilidade === 'Disponível') ||
        (selectedAvailability === 'ocupado' && profissional.disponibilidade === 'Ocupada');
      
      const matchRating = selectedRating === 'all' || 
        (selectedRating === '4.5+' && profissional.avaliacao >= 4.5) ||
        (selectedRating === '4.0+' && profissional.avaliacao >= 4.0);
      
      const matchPrice = selectedPriceRange === 'all' ||
        (selectedPriceRange === 'baixo' && profissional.precoMax <= 200) ||
        (selectedPriceRange === 'medio' && profissional.precoMin >= 150 && profissional.precoMax <= 300) ||
        (selectedPriceRange === 'alto' && profissional.precoMin >= 250);

      return matchSearch && matchProfession && matchLocation && matchAvailability && matchRating && matchPrice;
    });
  }, [searchTerm, selectedProfession, selectedLocation, selectedAvailability, selectedRating, selectedPriceRange]);

  const handleInvite = (profissional) => {
    setSelectedProfessional(profissional);
    setIsInviteModalOpen(true);
  };

  const sendInvite = () => {
    // Aqui seria feita a integração com o backend
    console.log('Enviando convite para:', selectedProfessional.nome, inviteData);
    alert(`Convite enviado para ${selectedProfessional.nome} com sucesso!`);
    setIsInviteModalOpen(false);
    setInviteData({
      projectName: '',
      location: '',
      startDate: '',
      description: '',
      budget: ''
    });
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${i < Math.floor(rating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Vitrine de Profissionais</h2>
          <p className="text-gray-600">Encontre os melhores profissionais para seu projeto</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700">
          <User className="h-4 w-4 mr-2" />
          Cadastrar Perfil
        </Button>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-gray-600" />
            <h3 className="text-lg font-semibold">Filtros de Busca</h3>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-4">
            {/* Busca */}
            <div className="lg:col-span-2">
              <Label htmlFor="search">Buscar</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="search"
                  placeholder="Nome, profissão ou especialidade..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>

            {/* Profissão */}
            <div>
              <Label>Profissão</Label>
              <Select value={selectedProfession} onValueChange={setSelectedProfession}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as profissões" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as profissões</SelectItem>
                  {profissoes.filter(p => p !== 'all').map(profissao => (
                    <SelectItem key={profissao} value={profissao}>{profissao}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Localização */}
            <div>
              <Label>Localização</Label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as regiões" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas as regiões</SelectItem>
                  {localizacoes.filter(l => l !== 'all').map(localizacao => (
                    <SelectItem key={localizacao} value={localizacao}>{localizacao}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Disponibilidade */}
            <div>
              <Label>Disponibilidade</Label>
              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="disponivel">Disponível</SelectItem>
                  <SelectItem value="ocupado">Ocupado</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Avaliação */}
            <div>
              <Label>Avaliação</Label>
              <Select value={selectedRating} onValueChange={setSelectedRating}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Todas</SelectItem>
                  <SelectItem value="4.5+">4.5+ estrelas</SelectItem>
                  <SelectItem value="4.0+">4.0+ estrelas</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Filtro de Preço */}
          <div className="mt-4">
            <Label>Faixa de Preço</Label>
            <Select value={selectedPriceRange} onValueChange={setSelectedPriceRange}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Todas as faixas" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as faixas</SelectItem>
                <SelectItem value="baixo">Até R$ 200</SelectItem>
                <SelectItem value="medio">R$ 150 - R$ 300</SelectItem>
                <SelectItem value="alto">R$ 250+</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Resultados */}
      <div className="flex justify-between items-center">
        <p className="text-gray-600">
          {profissionaisFiltrados.length} profissionais encontrados
        </p>
        <Select defaultValue="rating">
          <SelectTrigger className="w-48">
            <SelectValue placeholder="Ordenar por" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="rating">Melhor avaliação</SelectItem>
            <SelectItem value="price">Menor preço</SelectItem>
            <SelectItem value="experience">Mais experiente</SelectItem>
            <SelectItem value="recent">Mais recente</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Grid de Profissionais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {profissionaisFiltrados.map((profissional) => (
          <Card key={profissional.id} className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardContent className="p-6">
              {/* Avatar e Info Básica */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-xl font-bold">
                  {profissional.nome.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{profissional.nome}</h3>
                  <p className="text-gray-600">{profissional.profissao}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    {renderStars(profissional.avaliacao)}
                    <span className="text-sm text-gray-600 ml-2">
                      {profissional.avaliacao} ({profissional.totalAvaliacoes} avaliações)
                    </span>
                  </div>
                </div>
              </div>

              {/* Informações de Contato */}
              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="h-4 w-4 mr-2" />
                  {profissional.localizacao}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Phone className="h-4 w-4 mr-2" />
                  {profissional.telefone}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <Mail className="h-4 w-4 mr-2" />
                  {profissional.email}
                </div>
              </div>

              {/* Estatísticas */}
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <Briefcase className="h-4 w-4 mr-1" />
                    Projetos
                  </div>
                  <div className="text-lg font-semibold">{profissional.projetosConcluidos}</div>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center text-sm text-gray-600">
                    <Clock className="h-4 w-4 mr-1" />
                    Experiência
                  </div>
                  <div className="text-lg font-semibold">{profissional.experiencia}</div>
                </div>
              </div>

              {/* Status e Preço */}
              <div className="flex justify-between items-center mb-4">
                <Badge 
                  variant={profissional.disponibilidade === 'Disponível' ? 'default' : 'secondary'}
                  className={profissional.disponibilidade === 'Disponível' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}
                >
                  {profissional.disponibilidade}
                </Badge>
                <div className="text-right">
                  <div className="text-lg font-bold text-green-600">
                    R$ {profissional.precoMin}-{profissional.precoMax}/{profissional.unidadePreco}
                  </div>
                  <div className="text-xs text-gray-500">Último trabalho: {profissional.ultimoTrabalho}</div>
                </div>
              </div>

              {/* Especialidades */}
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-700 mb-2">Especialidades:</p>
                <div className="flex flex-wrap gap-1">
                  {profissional.especialidades.map((especialidade, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {especialidade}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Descrição */}
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {profissional.descricao}
              </p>

              {/* Certificações */}
              <div className="mb-4">
                <div className="flex items-center space-x-2">
                  <Award className="h-4 w-4 text-blue-600" />
                  <span className="text-sm font-medium text-gray-700">Certificações:</span>
                </div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {profissional.certificacoes.map((cert, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-blue-50 text-blue-700">
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Botões de Ação */}
              <div className="flex space-x-2">
                <Button variant="outline" className="flex-1">
                  <User className="h-4 w-4 mr-2" />
                  Ver Perfil
                </Button>
                <Button 
                  className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  onClick={() => handleInvite(profissional)}
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Convidar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de Convite */}
      <Dialog open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
        <DialogContent className="sm:max-w-[500px]">
          <DialogHeader>
            <DialogTitle>Convidar {selectedProfessional?.nome}</DialogTitle>
            <DialogDescription>
              Envie um convite profissional para {selectedProfessional?.nome} participar do seu projeto.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label htmlFor="projectName">Nome do Projeto</Label>
              <Input
                id="projectName"
                value={inviteData.projectName}
                onChange={(e) => setInviteData({...inviteData, projectName: e.target.value})}
                placeholder="Ex: Construção Residencial Vila Madalena"
              />
            </div>
            <div>
              <Label htmlFor="location">Localização da Obra</Label>
              <Input
                id="location"
                value={inviteData.location}
                onChange={(e) => setInviteData({...inviteData, location: e.target.value})}
                placeholder="Ex: São Paulo, SP"
              />
            </div>
            <div>
              <Label htmlFor="startDate">Data de Início Prevista</Label>
              <Input
                id="startDate"
                type="date"
                value={inviteData.startDate}
                onChange={(e) => setInviteData({...inviteData, startDate: e.target.value})}
              />
            </div>
            <div>
              <Label htmlFor="budget">Orçamento Estimado</Label>
              <Input
                id="budget"
                value={inviteData.budget}
                onChange={(e) => setInviteData({...inviteData, budget: e.target.value})}
                placeholder="Ex: R$ 15.000"
              />
            </div>
            <div>
              <Label htmlFor="description">Descrição do Projeto</Label>
              <Textarea
                id="description"
                value={inviteData.description}
                onChange={(e) => setInviteData({...inviteData, description: e.target.value})}
                placeholder="Descreva os detalhes do projeto e o que você espera do profissional..."
                rows={4}
              />
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsInviteModalOpen(false)}>
                Cancelar
              </Button>
              <Button onClick={sendInvite} className="bg-gradient-to-r from-blue-600 to-purple-600">
                Enviar Convite
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default VitrineProfissionais;
