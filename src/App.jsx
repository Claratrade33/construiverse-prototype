import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Badge } from '@/components/ui/badge.jsx'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs.jsx'
import { Input } from '@/components/ui/input.jsx'
import { Label } from '@/components/ui/label.jsx'
import { Textarea } from '@/components/ui/textarea.jsx'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select.jsx'
import {
  Building2,
  Users,
  Store,
  HardHat,
  Brain,
  FileText,
  Calculator,
  MessageSquare,
  CheckCircle,
  Clock,
  Upload,
  Search,
  Settings,
  BarChart3,
  Star,
  MapPin,
  Phone,
  Mail,
  Award,
  Calendar,
  DollarSign,
  TrendingUp,
  Home,
  Briefcase,
  UserCheck,
  Filter,
  Send,
  Eye,
  Plus,
  Edit,
  Trash2
} from 'lucide-react'
import './App.css'

const API_BASE_URL = 'https://j6h5i7cgdge5.manus.space/api';

// Mock data para a Vitrine de Profissionais
const mockProfessionals = [
  {
    id: '1',
    nome: 'João Silva',
    profissao: 'Pedreiro',
    especialidades: ['Alvenaria', 'Fundação', 'Acabamento'],
    avaliacao: 4.8,
    totalAvaliacoes: 127,
    telefone: '(11) 99999-1234',
    email: 'joao.silva@email.com',
    localizacao: 'São Paulo, SP',
    disponibilidade: 'Disponível',
    certificacoes: ['NR-18', 'Técnico em Edificações'],
    projetos_concluidos: 45,
    foto: '/api/placeholder/150/150',
    descricao: 'Pedreiro experiente com mais de 10 anos de atuação em obras residenciais e comerciais.',
    preco_medio: 'R$ 200-300/dia'
  },
  {
    id: '2',
    nome: 'Maria Santos',
    profissao: 'Arquiteta',
    especialidades: ['Projetos Residenciais', 'Design de Interiores', 'Sustentabilidade'],
    avaliacao: 4.9,
    totalAvaliacoes: 89,
    telefone: '(11) 98888-5678',
    email: 'maria.santos@arquitetura.com',
    localizacao: 'São Paulo, SP',
    disponibilidade: 'Ocupada',
    certificacoes: ['CAU/SP', 'LEED Green Associate'],
    projetos_concluidos: 78,
    foto: '/api/placeholder/150/150',
    descricao: 'Arquiteta especializada em projetos sustentáveis e design contemporâneo.',
    preco_medio: 'R$ 150-200/m²'
  },
  {
    id: '3',
    nome: 'Carlos Oliveira',
    profissao: 'Eletricista',
    especialidades: ['Instalações Residenciais', 'Automação', 'Energia Solar'],
    avaliacao: 4.7,
    totalAvaliacoes: 156,
    telefone: '(11) 97777-9012',
    email: 'carlos.eletricista@email.com',
    localizacao: 'São Paulo, SP',
    disponibilidade: 'Disponível',
    certificacoes: ['NR-10', 'Técnico em Eletrotécnica'],
    projetos_concluidos: 92,
    foto: '/api/placeholder/150/150',
    descricao: 'Eletricista qualificado com expertise em sistemas modernos e energia renovável.',
    preco_medio: 'R$ 180-250/dia'
  },
  {
    id: '4',
    nome: 'Ana Costa',
    profissao: 'Pintora',
    especialidades: ['Pintura Residencial', 'Textura', 'Decorativa'],
    avaliacao: 4.6,
    totalAvaliacoes: 73,
    telefone: '(11) 96666-3456',
    email: 'ana.pintora@email.com',
    localizacao: 'São Paulo, SP',
    disponibilidade: 'Disponível',
    certificacoes: ['Curso Técnico em Pintura'],
    projetos_concluidos: 34,
    foto: '/api/placeholder/150/150',
    descricao: 'Pintora especializada em acabamentos de alta qualidade e técnicas decorativas.',
    preco_medio: 'R$ 120-180/dia'
  }
];

// Mock data para imóveis/obras
const mockProperties = [
  {
    id: '1',
    titulo: 'Residencial Vista Verde',
    tipo: 'Apartamento',
    status: 'Em Construção',
    progresso: 75,
    previsao_entrega: '2024-06-15',
    preco: 450000,
    area: 85,
    quartos: 3,
    banheiros: 2,
    vagas: 1,
    endereco: 'Rua das Flores, 123 - Vila Madalena, SP',
    construtora: 'Construtora ABC',
    arquiteto: 'Maria Santos',
    engenheiro: 'Pedro Lima',
    corretores: ['Roberto Silva', 'Fernanda Costa'],
    imagens: ['/api/placeholder/400/300'],
    descricao: 'Apartamento moderno com acabamento de primeira qualidade.'
  },
  {
    id: '2',
    titulo: 'Casa Térrea Jardim Paulista',
    tipo: 'Casa',
    status: 'Concluído',
    progresso: 100,
    previsao_entrega: '2024-01-20',
    preco: 850000,
    area: 180,
    quartos: 4,
    banheiros: 3,
    vagas: 2,
    endereco: 'Alameda Santos, 456 - Jardim Paulista, SP',
    construtora: 'Construtora XYZ',
    arquiteto: 'João Arquiteto',
    engenheiro: 'Ana Engenheira',
    corretores: ['Carlos Corretor', 'Lucia Vendas'],
    imagens: ['/api/placeholder/400/300'],
    descricao: 'Casa térrea com jardim amplo e design contemporâneo.'
  }
];

function App() {
  const [activeModule, setActiveModule] = useState('dashboard')
  const [userType, setUserType] = useState('profissional')
  const [projects, setProjects] = useState([])
  const [quotes, setQuotes] = useState([])
  const [newProjectName, setNewProjectName] = useState('')
  const [newProjectClient, setNewProjectClient] = useState('')
  const [newProjectDescription, setNewProjectDescription] = useState('')
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [iaAnalysisResult, setIaAnalysisResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  
  // Estados para a Vitrine de Profissionais
  const [professionals, setProfessionals] = useState(mockProfessionals)
  const [filteredProfessionals, setFilteredProfessionals] = useState(mockProfessionals)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedProfession, setSelectedProfession] = useState('todos')
  const [selectedLocation, setSelectedLocation] = useState('todos')
  const [selectedAvailability, setSelectedAvailability] = useState('todos')
  
  // Estados para Vitrine de Imóveis
  const [properties, setProperties] = useState(mockProperties)
  const [selectedProperty, setSelectedProperty] = useState(null)

  useEffect(() => {
    fetchProjects()
    fetchQuotes()
  }, [])

  useEffect(() => {
    filterProfessionals()
  }, [searchTerm, selectedProfession, selectedLocation, selectedAvailability, professionals])

  const filterProfessionals = () => {
    let filtered = professionals

    if (searchTerm) {
      filtered = filtered.filter(prof => 
        prof.nome.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.profissao.toLowerCase().includes(searchTerm.toLowerCase()) ||
        prof.especialidades.some(esp => esp.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    if (selectedProfession !== 'todos') {
      filtered = filtered.filter(prof => prof.profissao === selectedProfession)
    }

    if (selectedLocation !== 'todos') {
      filtered = filtered.filter(prof => prof.localizacao.includes(selectedLocation))
    }

    if (selectedAvailability !== 'todos') {
      filtered = filtered.filter(prof => prof.disponibilidade === selectedAvailability)
    }

    setFilteredProfessionals(filtered)
  }

  const fetchProjects = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/projetos`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setProjects(data)
    } catch (e) {
      setError(`Falha ao carregar projetos: ${e.message}`)
      console.error("Erro ao carregar projetos:", e)
    } finally {
      setLoading(false)
    }
  }

  const fetchQuotes = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      setQuotes(data)
    } catch (e) {
      setError(`Falha ao carregar orçamentos: ${e.message}`)
      console.error("Erro ao carregar orçamentos:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async () => {
    setLoading(true)
    setError(null)
    try {
      const profissionalId = '823d3f6a-29e0-4a8d-8269-8d8bc4f47e39'
      const clienteId = '3a269b22-96e4-40cd-9cff-0f0f983c09d7'

      const response = await fetch(`${API_BASE_URL}/projetos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          nome_projeto: newProjectName,
          descricao: newProjectDescription,
          profissional_id: profissionalId,
          cliente_id: clienteId,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      const newProject = await response.json()
      setProjects([...projects, newProject])
      setNewProjectName('')
      setNewProjectClient('')
      setNewProjectDescription('')
      alert('Projeto criado com sucesso!')
      fetchProjects()
    } catch (e) {
      setError(`Falha ao criar projeto: ${e.message}`)
      console.error("Erro ao criar projeto:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleAnalyzeProjectWithIA = async (projectId, projectName, projectDescription) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/ia/analisar-projeto`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projeto_id: projectId,
          nome_projeto: projectName,
          descricao: projectDescription,
          substituir_materiais: true,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      const result = await response.json()
      setIaAnalysisResult(result)
      alert('Análise de IA concluída com sucesso!')
      fetchProjects()
    } catch (e) {
      setError(`Falha ao analisar projeto com IA: ${e.message}`)
      console.error("Erro ao analisar projeto com IA:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleRequestQuote = async (projectId) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos/solicitar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          projeto_id: projectId,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      alert('Orçamento solicitado com sucesso!')
      fetchQuotes()
    } catch (e) {
      setError(`Falha ao solicitar orçamento: ${e.message}`)
      console.error("Erro ao solicitar orçamento:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleAcceptQuote = async (quoteId) => {
    setLoading(true)
    setError(null)
    try {
      const response = await fetch(`${API_BASE_URL}/orcamentos/${quoteId}/aceitar`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.erro || `HTTP error! status: ${response.status}`)
      }

      alert('Orçamento aceito com sucesso!')
      fetchQuotes()
    } catch (e) {
      setError(`Falha ao aceitar orçamento: ${e.message}`)
      console.error("Erro ao aceitar orçamento:", e)
    } finally {
      setLoading(false)
    }
  }

  const handleInviteProfessional = (professionalId, professionalName) => {
    alert(`Convite enviado para ${professionalName}!\n\nPrezado(a) ${professionalName},\n\nA ConstroiVerse iniciará uma obra em São Paulo no mês de outubro e está buscando profissionais qualificados para colaborar em nosso projeto. Seu perfil na ConstroiVerse chamou nossa atenção.\n\nGostaríamos de convidá-lo(a) para conhecer mais sobre este projeto e discutir uma possível oportunidade de colaboração. Poderíamos agendar uma reunião para apresentar os detalhes e entender como suas habilidades podem agregar valor à nossa equipe?\n\nAgradecemos seu tempo e interesse.\n\nAtenciosamente,\nEquipe ConstroiVerse`)
  }

  const userModules = {
    profissional: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'orcamentos', name: 'Orçamentos', icon: <Calculator className="w-4 h-4" /> },
      { id: 'obras', name: 'Obras', icon: <HardHat className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Vitrine de Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ],
    loja: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'vendas', name: 'Vendas', icon: <Store className="w-4 h-4" /> },
      { id: 'orcamentos', name: 'Orçamentos', icon: <Calculator className="w-4 h-4" /> },
      { id: 'clientes', name: 'Clientes', icon: <Users className="w-4 h-4" /> },
      { id: 'estoque', name: 'Estoque', icon: <Briefcase className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ],
    cliente: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Meus Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'vitrine-imoveis', name: 'Imóveis', icon: <Home className="w-4 h-4" /> }
    ],
    construtora: [
      { id: 'dashboard', name: 'Dashboard', icon: <BarChart3 className="w-4 h-4" /> },
      { id: 'projetos', name: 'Projetos', icon: <FileText className="w-4 h-4" /> },
      { id: 'obras', name: 'Obras', icon: <HardHat className="w-4 h-4" /> },
      { id: 'vitrine-profissionais', name: 'Profissionais', icon: <Users className="w-4 h-4" /> },
      { id: 'vitrine-imoveis', name: 'Imóveis', icon: <Home className="w-4 h-4" /> },
      { id: 'financeiro', name: 'Financeiro', icon: <DollarSign className="w-4 h-4" /> }
    ]
  }

  const renderDashboard = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Projetos Ativos</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.length}</div>
            <p className="text-xs text-muted-foreground">
              <TrendingUp className="inline w-3 h-3 mr-1" />
              +12% este mês
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Orçamentos Pendentes</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{quotes.filter(q => q.status === 'Solicitado').length}</div>
            <p className="text-xs text-muted-foreground">Aguardando resposta</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Obras em Andamento</CardTitle>
            <HardHat className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projects.filter(p => p.status === 'Em Andamento').length}</div>
            <p className="text-xs text-muted-foreground">Projetos ativos</p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">IA Processando</CardTitle>
            <Brain className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{iaAnalysisResult ? 1 : 0}</div>
            <p className="text-xs text-muted-foreground">Análise de materiais</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Projetos Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {projects.slice(0, 3).map((project) => (
                <div key={project.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-medium">{project.nome_projeto}</h4>
                    <p className="text-sm text-muted-foreground">{project.cliente?.nome || 'N/A'}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={project.status === 'Concluído' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Orçamentos Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {quotes.slice(0, 3).map((quote) => (
                <div key={quote.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <div className="flex-1">
                    <h4 className="font-medium">{quote.loja?.nome_fantasia || 'N/A'}</h4>
                    <p className="text-sm text-muted-foreground">{quote.projeto?.nome || 'N/A'}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium">{quote.valor_total ? `R$ ${quote.valor_total.toFixed(2)}` : 'N/A'}</div>
                    <Badge variant={quote.status === 'Aceito' ? 'default' : 'secondary'} className="text-xs">
                      {quote.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderVitrineProfissionais = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Vitrine de Profissionais</h2>
        <Button onClick={() => alert('Funcionalidade de cadastro de profissional não implementada.')}>
          <Plus className="w-4 h-4 mr-2" />
          Cadastrar Perfil
        </Button>
      </div>

      {/* Filtros */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Filtros de Busca
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="search">Buscar</Label>
              <Input
                id="search"
                placeholder="Nome, profissão ou especialidade..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="profession">Profissão</Label>
              <Select value={selectedProfession} onValueChange={setSelectedProfession}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as profissões" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas as profissões</SelectItem>
                  <SelectItem value="Pedreiro">Pedreiro</SelectItem>
                  <SelectItem value="Arquiteta">Arquiteta</SelectItem>
                  <SelectItem value="Eletricista">Eletricista</SelectItem>
                  <SelectItem value="Pintora">Pintora</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="location">Localização</Label>
              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas as regiões" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas as regiões</SelectItem>
                  <SelectItem value="São Paulo">São Paulo</SelectItem>
                  <SelectItem value="Rio de Janeiro">Rio de Janeiro</SelectItem>
                  <SelectItem value="Belo Horizonte">Belo Horizonte</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="availability">Disponibilidade</Label>
              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger>
                  <SelectValue placeholder="Todas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="todos">Todas</SelectItem>
                  <SelectItem value="Disponível">Disponível</SelectItem>
                  <SelectItem value="Ocupada">Ocupada</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Profissionais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProfessionals.map((professional) => (
          <Card key={professional.id} className="hover:shadow-lg transition-all duration-300 hover:scale-105">
            <CardHeader className="text-center">
              <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-gray-500" />
              </div>
              <CardTitle className="text-lg">{professional.nome}</CardTitle>
              <CardDescription className="text-base font-medium text-primary">
                {professional.profissao}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < Math.floor(professional.avaliacao)
                        ? 'text-yellow-400 fill-current'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
                <span className="ml-2 text-sm text-muted-foreground">
                  {professional.avaliacao} ({professional.totalAvaliacoes} avaliações)
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{professional.localizacao}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <span>{professional.telefone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span className="truncate">{professional.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-muted-foreground" />
                  <span>{professional.projetos_concluidos} projetos concluídos</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Badge variant={professional.disponibilidade === 'Disponível' ? 'default' : 'secondary'}>
                  {professional.disponibilidade}
                </Badge>
                <span className="text-sm font-medium text-green-600">
                  {professional.preco_medio}
                </span>
              </div>

              <div className="space-y-2">
                <h5 className="font-medium text-sm">Especialidades:</h5>
                <div className="flex flex-wrap gap-1">
                  {professional.especialidades.map((esp, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {esp}
                    </Badge>
                  ))}
                </div>
              </div>

              <p className="text-sm text-muted-foreground">
                {professional.descricao}
              </p>

              <div className="flex gap-2 pt-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => alert(`Visualizando perfil completo de ${professional.nome}`)}
                >
                  <Eye className="w-4 h-4 mr-1" />
                  Ver Perfil
                </Button>
                <Button 
                  size="sm" 
                  className="flex-1"
                  onClick={() => handleInviteProfessional(professional.id, professional.nome)}
                >
                  <Send className="w-4 h-4 mr-1" />
                  Convidar
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProfessionals.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <Users className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium mb-2">Nenhum profissional encontrado</h3>
            <p className="text-muted-foreground">
              Tente ajustar os filtros de busca para encontrar profissionais.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )

  const renderVitrineImoveis = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Vitrine de Imóveis</h2>
        <Button onClick={() => alert('Funcionalidade de cadastro de imóvel não implementada.')}>
          <Plus className="w-4 h-4 mr-2" />
          Cadastrar Imóvel
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {properties.map((property) => (
          <Card key={property.id} className="hover:shadow-lg transition-all duration-300">
            <div className="aspect-video bg-gray-200 rounded-t-lg flex items-center justify-center">
              <Home className="w-16 h-16 text-gray-400" />
            </div>
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle className="text-lg">{property.titulo}</CardTitle>
                  <CardDescription>{property.endereco}</CardDescription>
                </div>
                <Badge variant={property.status === 'Concluído' ? 'default' : 'secondary'}>
                  {property.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Tipo:</span>
                  <span className="ml-2 font-medium">{property.tipo}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Área:</span>
                  <span className="ml-2 font-medium">{property.area}m²</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Quartos:</span>
                  <span className="ml-2 font-medium">{property.quartos}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Banheiros:</span>
                  <span className="ml-2 font-medium">{property.banheiros}</span>
                </div>
              </div>

              {property.status === 'Em Construção' && (
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progresso da Obra</span>
                    <span>{property.progresso}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300" 
                      style={{ width: `${property.progresso}%` }}
                    ></div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>Previsão de entrega: {new Date(property.previsao_entrega).toLocaleDateString()}</span>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <h5 className="font-medium text-sm">Profissionais Envolvidos:</h5>
                <div className="text-sm space-y-1">
                  <div><span className="text-muted-foreground">Arquiteto:</span> {property.arquiteto}</div>
                  <div><span className="text-muted-foreground">Engenheiro:</span> {property.engenheiro}</div>
                  <div><span className="text-muted-foreground">Construtora:</span> {property.construtora}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h5 className="font-medium text-sm">Corretores Disponíveis:</h5>
                <div className="flex flex-wrap gap-1">
                  {property.corretores.map((corretor, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {corretor}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <div className="text-2xl font-bold text-green-600">
                  R$ {property.preco.toLocaleString()}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-1" />
                    Ver Detalhes
                  </Button>
                  <Button size="sm">
                    <Phone className="w-4 h-4 mr-1" />
                    Contatar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )

  const renderFinanceiro = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gestão Financeira</h2>
        <Button onClick={() => alert('Funcionalidade de nova transação não implementada.')}>
          <Plus className="w-4 h-4 mr-2" />
          Nova Transação
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receitas do Mês</CardTitle>
            <TrendingUp className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">R$ 15.240,00</div>
            <p className="text-xs text-muted-foreground">
              +8% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Despesas do Mês</CardTitle>
            <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">R$ 8.750,00</div>
            <p className="text-xs text-muted-foreground">
              -3% em relação ao mês anterior
            </p>
          </CardContent>
        </Card>
        
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Saldo Atual</CardTitle>
            <DollarSign className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">R$ 6.490,00</div>
            <p className="text-xs text-muted-foreground">
              Disponível em conta
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Receitas Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { descricao: 'Projeto Casa Silva', valor: 5000, data: '2024-10-01', tipo: 'Serviço' },
                { descricao: 'Consultoria Arquitetônica', valor: 2500, data: '2024-09-28', tipo: 'Consultoria' },
                { descricao: 'Reforma Apartamento', valor: 7740, data: '2024-09-25', tipo: 'Serviço' }
              ].map((receita, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{receita.descricao}</h4>
                    <p className="text-sm text-muted-foreground">{receita.tipo} • {receita.data}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-green-600">+R$ {receita.valor.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Despesas Recentes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { descricao: 'Materiais de Construção', valor: 3200, data: '2024-10-02', tipo: 'Material' },
                { descricao: 'Combustível', valor: 450, data: '2024-10-01', tipo: 'Transporte' },
                { descricao: 'Ferramentas', valor: 1100, data: '2024-09-30', tipo: 'Equipamento' }
              ].map((despesa, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium">{despesa.descricao}</h4>
                    <p className="text-sm text-muted-foreground">{despesa.tipo} • {despesa.data}</p>
                  </div>
                  <div className="text-right">
                    <div className="font-medium text-red-600">-R$ {despesa.valor.toLocaleString()}</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )

  const renderProjetos = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gerenciar Projetos</h2>
        <Button onClick={handleCreateProject} disabled={loading || !newProjectName || !newProjectClient}>
          <Upload className="w-4 h-4 mr-2" />
          Novo Projeto
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Upload de Projeto com IA</CardTitle>
          <CardDescription>
            Faça upload de plantas, memoriais ou documentos. Nossa IA analisará automaticamente e extrairá a lista de materiais.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="project-name">Nome do Projeto</Label>
              <Input id="project-name" placeholder="Ex: Casa Residencial - São Paulo" value={newProjectName} onChange={(e) => setNewProjectName(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="client">Cliente</Label>
              <Input id="client" placeholder="Nome do cliente" value={newProjectClient} onChange={(e) => setNewProjectClient(e.target.value)} />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="description">Descrição</Label>
            <Textarea id="description" placeholder="Descreva o projeto..." value={newProjectDescription} onChange={(e) => setNewProjectDescription(e.target.value)} />
          </div>
          
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-gray-400 transition-colors">
            <Upload className="w-12 h-12 mx-auto text-gray-400 mb-4" />
            <p className="text-lg font-medium">Arraste arquivos aqui ou clique para selecionar</p>
            <p className="text-sm text-muted-foreground">Suporte para PDF, DWG, JPG, PNG (máx. 50MB)</p>
            <Button variant="outline" className="mt-4" onClick={() => alert('Funcionalidade de upload de arquivo não implementada neste protótipo.')}>Selecionar Arquivos</Button>
          </div>
          
          <div className="flex items-center gap-2 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <Brain className="w-5 h-5 text-blue-600" />
            <span className="text-sm">A IA analisará automaticamente os documentos e gerará a lista de materiais</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Projetos Existentes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {projects.map((project) => (
              <div key={project.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium">{project.nome_projeto}</h4>
                  <p className="text-sm text-muted-foreground">Cliente: {project.cliente?.nome || 'N/A'}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={project.status === 'Concluído' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                  {project.materiais && project.materiais.length > 0 && (
                    <div className="mt-2 text-sm text-muted-foreground">
                      Materiais identificados: {project.materiais.length}
                    </div>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" onClick={() => alert(`Detalhes do Projeto ${project.nome_projeto}`)}>Ver Detalhes</Button>
                  <Button size="sm" onClick={() => handleAnalyzeProjectWithIA(project.id, project.nome_projeto, project.descricao)} disabled={loading}>
                    <Brain className="w-4 h-4 mr-1" />
                    Analisar com IA
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => handleRequestQuote(project.id)} disabled={loading}>
                    <Calculator className="w-4 h-4 mr-1" />
                    Solicitar Orçamento
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderOrcamentos = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gerenciar Orçamentos</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Solicitar Orçamento com IA</CardTitle>
          <CardDescription>
            Selecione um projeto e nossa IA encontrará as melhores opções de lojas para você.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="project-select">Projeto</Label>
              <Select value={selectedProjectId} onValueChange={setSelectedProjectId}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione um projeto" />
                </SelectTrigger>
                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.nome_projeto}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="region">Região</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione a região" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="sp">São Paulo</SelectItem>
                  <SelectItem value="rj">Rio de Janeiro</SelectItem>
                  <SelectItem value="mg">Minas Gerais</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <div className="flex items-center gap-2 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <Brain className="w-5 h-5 text-green-600" />
            <span className="text-sm">A IA selecionará automaticamente as lojas com melhor custo-benefício na sua região</span>
          </div>
          
          <Button className="w-full" onClick={() => handleRequestQuote(selectedProjectId)} disabled={loading || !selectedProjectId}>
            <Search className="w-4 h-4 mr-2" />
            Buscar Melhores Orçamentos
          </Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Orçamentos Recebidos</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {quotes.map((quote) => (
              <div key={quote.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="flex-1">
                  <h4 className="font-medium">{quote.loja?.nome_fantasia || 'N/A'}</h4>
                  <p className="text-sm text-muted-foreground">{quote.projeto?.nome || 'N/A'}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge variant={quote.status === 'Aceito' ? 'default' : 'secondary'}>
                      {quote.status}
                    </Badge>
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">{new Date(quote.data_solicitacao).toLocaleString()}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-lg font-bold">{quote.valor_total ? `R$ ${quote.valor_total.toFixed(2)}` : 'N/A'}</div>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm" onClick={() => alert(`Detalhes do Orçamento ${quote.id}`)}>Ver Detalhes</Button>
                    {quote.status === 'Solicitado' && (
                      <Button size="sm" onClick={() => handleAcceptQuote(quote.id)} disabled={loading}>
                        Aceitar
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderObras = () => (
    <div className="space-y-6">
      {loading && <div className="text-center text-blue-500">Carregando...</div>}
      {error && <div className="text-center text-red-500">Erro: {error}</div>}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Gerenciar Obras</h2>
        <Button onClick={() => alert('Funcionalidade de Nova Obra não implementada.')}>
          <HardHat className="w-4 h-4 mr-2" />
          Nova Obra
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Obras em Andamento</CardTitle>
          <CardDescription>
            Acompanhe o progresso das obras e gerencie as equipes de profissionais.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {projects.filter(p => p.status === 'Em Andamento').map((project) => (
              <div key={project.id} className="border rounded-lg p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-medium text-lg">{project.nome_projeto}</h4>
                    <p className="text-sm text-muted-foreground">Cliente: {project.cliente?.nome || 'N/A'}</p>
                  </div>
                  <Badge>Em Andamento</Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">{project.progress || '65'}%</div>
                    <div className="text-sm text-muted-foreground">Progresso</div>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">{project.profissionais_count || '8'}</div>
                    <div className="text-sm text-muted-foreground">Profissionais</div>
                  </div>
                  <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                    <div className="text-2xl font-bold text-orange-600">{project.tarefas_pendentes || '3'}</div>
                    <div className="text-sm text-muted-foreground">Tarefas Pendentes</div>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h5 className="font-medium mt-4">Tarefas Recentes:</h5>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span>Fundação concluída</span>
                      </div>
                      <span className="text-sm text-muted-foreground">João (Pedreiro)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-orange-600" />
                        <span>Instalação elétrica em andamento</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Carlos (Eletricista)</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                      <div className="flex items-center gap-3">
                        <Clock className="w-5 h-5 text-blue-600" />
                        <span>Pintura agendada</span>
                      </div>
                      <span className="text-sm text-muted-foreground">Maria (Pintora)</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-2 mt-4">
                  <Button variant="outline" size="sm" onClick={() => alert(`Detalhes da Obra ${project.nome_projeto}`)}>Ver Detalhes</Button>
                  <Button variant="outline" size="sm" onClick={() => alert('Adicionar Tarefa não implementado.')}>Adicionar Tarefa</Button>
                  <Button size="sm" onClick={() => alert('Atualizar Progresso não implementado.')}>Atualizar Progresso</Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  const renderContent = () => {
    switch (activeModule) {
      case 'dashboard':
        return renderDashboard()
      case 'projetos':
        return renderProjetos()
      case 'orcamentos':
        return renderOrcamentos()
      case 'obras':
        return renderObras()
      case 'vitrine-profissionais':
        return renderVitrineProfissionais()
      case 'vitrine-imoveis':
        return renderVitrineImoveis()
      case 'financeiro':
        return renderFinanceiro()
      default:
        return renderDashboard()
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card shadow-sm">
        <div className="flex h-16 items-center px-6">
          <div className="flex items-center gap-3">
            <Building2 className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              ConstroiVerse
            </h1>
            <Badge variant="outline" className="text-xs">
              Beta
            </Badge>
          </div>
          
          <div className="ml-auto flex items-center gap-4">
            <Select value={userType} onValueChange={setUserType}>
              <SelectTrigger className="w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="profissional">Profissional</SelectItem>
                <SelectItem value="loja">Loja</SelectItem>
                <SelectItem value="cliente">Cliente</SelectItem>
                <SelectItem value="construtora">Construtora</SelectItem>
              </SelectContent>
            </Select>
            
            <Button variant="outline" size="sm">
              <MessageSquare className="w-4 h-4" />
            </Button>
            
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 border-r bg-card h-[calc(100vh-4rem)] shadow-sm">
          <nav className="p-4">
            <div className="space-y-2">
              {userModules[userType]?.map((module) => (
                <Button
                  key={module.id}
                  variant={activeModule === module.id ? "default" : "ghost"}
                  className="w-full justify-start hover:scale-105 transition-transform"
                  onClick={() => setActiveModule(module.id)}
                >
                  {module.icon}
                  {module.name}
                </Button>
              ))}
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 overflow-auto">
          {renderContent()}
        </main>
      </div>
    </div>
  )
}

export default App
