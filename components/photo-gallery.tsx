"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"

interface Photo {
  id: string
  url: string
  title: string
  description?: string
  category: string
  tags: string[]
  clientName?: string
  createdAt: string
  likes: number
}

export function PhotoGallery() {
  const [photos, setPhotos] = useState<Photo[]>([
    {
      id: "1",
      url: "/elegant-red-nail-art-with-roses.png",
      title: "Nail Art Rosas Vermelhas",
      description: "Design delicado com rosas vermelhas e detalhes dourados",
      category: "Nail Art",
      tags: ["rosas", "vermelho", "dourado", "elegante"],
      clientName: "Ana Silva",
      createdAt: "2024-01-15",
      likes: 24,
    },
    {
      id: "2",
      url: "/pink-french-manicure-with-glitter.png",
      title: "Francesinha Rosa com Glitter",
      description: "Francesinha clássica com toque moderno em rosa e glitter",
      category: "Francesinha",
      tags: ["francesinha", "rosa", "glitter", "clássico"],
      clientName: "Maria Santos",
      createdAt: "2024-01-14",
      likes: 18,
    },
    {
      id: "3",
      url: "/ombre-pink-to-white-nail-design.png",
      title: "Degradê Rosa e Branco",
      description: "Efeito degradê suave do rosa ao branco",
      category: "Degradê",
      tags: ["degradê", "rosa", "branco", "suave"],
      clientName: "Julia Costa",
      createdAt: "2024-01-13",
      likes: 31,
    },
    {
      id: "4",
      url: "/geometric-nail-art-in-coral-colors.png",
      title: "Geométrico Coral",
      description: "Padrões geométricos em tons de coral",
      category: "Geométrico",
      tags: ["geométrico", "coral", "moderno", "padrões"],
      createdAt: "2024-01-12",
      likes: 15,
    },
    {
      id: "5",
      url: "/floral-nail-art-with-small-flowers.png",
      title: "Flores Delicadas",
      description: "Pequenas flores pintadas à mão",
      category: "Floral",
      tags: ["flores", "delicado", "pintado à mão"],
      clientName: "Carla Oliveira",
      createdAt: "2024-01-11",
      likes: 27,
    },
    {
      id: "6",
      url: "/minimalist-nude-nail-design.png",
      title: "Minimalista Nude",
      description: "Design clean e minimalista em tons nude",
      category: "Minimalista",
      tags: ["minimalista", "nude", "clean", "simples"],
      createdAt: "2024-01-10",
      likes: 22,
    },
  ])

  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null)
  const [newPhoto, setNewPhoto] = useState({
    title: "",
    description: "",
    category: "",
    tags: "",
    clientName: "",
  })

  const categories = ["Nail Art", "Francesinha", "Degradê", "Geométrico", "Floral", "Minimalista", "Alongamento"]

  const filteredPhotos = photos.filter((photo) => {
    const matchesCategory = selectedCategory === "all" || photo.category === selectedCategory
    const matchesSearch =
      photo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      photo.tags.some((tag) => tag.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (photo.clientName && photo.clientName.toLowerCase().includes(searchTerm.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  const handleAddPhoto = () => {
    if (newPhoto.title && newPhoto.category) {
      const photo: Photo = {
        id: Date.now().toString(),
        url: `/placeholder.svg?height=300&width=300&query=${newPhoto.title}`,
        title: newPhoto.title,
        description: newPhoto.description,
        category: newPhoto.category,
        tags: newPhoto.tags.split(",").map((tag) => tag.trim()),
        clientName: newPhoto.clientName,
        createdAt: new Date().toISOString().split("T")[0],
        likes: 0,
      }
      setPhotos([photo, ...photos])
      setNewPhoto({
        title: "",
        description: "",
        category: "",
        tags: "",
        clientName: "",
      })
    }
  }

  const handleLike = (photoId: string) => {
    setPhotos(photos.map((photo) => (photo.id === photoId ? { ...photo, likes: photo.likes + 1 } : photo)))
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Galeria de Fotos</h2>
          <p className="text-muted-foreground">Suas criações e inspirações</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Adicionar Foto
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Adicionar Nova Foto</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Título</Label>
                <Input
                  id="title"
                  value={newPhoto.title}
                  onChange={(e) => setNewPhoto({ ...newPhoto, title: e.target.value })}
                  placeholder="Nome do design"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Categoria</Label>
                <Select onValueChange={(value) => setNewPhoto({ ...newPhoto, category: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione a categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="clientName">Nome da Cliente (opcional)</Label>
                <Input
                  id="clientName"
                  value={newPhoto.clientName}
                  onChange={(e) => setNewPhoto({ ...newPhoto, clientName: e.target.value })}
                  placeholder="Nome da cliente"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (separadas por vírgula)</Label>
                <Input
                  id="tags"
                  value={newPhoto.tags}
                  onChange={(e) => setNewPhoto({ ...newPhoto, tags: e.target.value })}
                  placeholder="rosa, elegante, flores"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  value={newPhoto.description}
                  onChange={(e) => setNewPhoto({ ...newPhoto, description: e.target.value })}
                  placeholder="Descreva o design..."
                  rows={3}
                />
              </div>
              <Button onClick={handleAddPhoto} className="w-full">
                Adicionar Foto
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Input
            placeholder="Buscar por título, tags ou cliente..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Todas as categorias" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Todas as categorias</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredPhotos.map((photo) => (
          <Card
            key={photo.id}
            className="border-border/50 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group"
            onClick={() => setSelectedPhoto(photo)}
          >
            <div className="relative">
              <img
                src={photo.url || "/placeholder.svg"}
                alt={photo.title}
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm rounded-full px-2 py-1 flex items-center gap-1">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
                <span className="text-white text-xs">{photo.likes}</span>
              </div>
              <Badge className="absolute top-2 left-2 bg-primary/90 text-primary-foreground">{photo.category}</Badge>
            </div>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground mb-1 line-clamp-1">{photo.title}</h3>
              {photo.clientName && <p className="text-xs text-muted-foreground mb-2">Cliente: {photo.clientName}</p>}
              <div className="flex flex-wrap gap-1 mb-2">
                {photo.tags.slice(0, 3).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {photo.tags.length > 3 && (
                  <Badge variant="secondary" className="text-xs">
                    +{photo.tags.length - 3}
                  </Badge>
                )}
              </div>
              <p className="text-xs text-muted-foreground">{new Date(photo.createdAt).toLocaleDateString("pt-BR")}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredPhotos.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="w-16 h-16 mx-auto mb-4 text-muted-foreground/50"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
          <h3 className="text-lg font-medium text-foreground mb-2">Nenhuma foto encontrada</h3>
          <p className="text-muted-foreground">Tente ajustar os filtros ou adicione uma nova foto</p>
        </div>
      )}

      {selectedPhoto && (
        <Dialog open={!!selectedPhoto} onOpenChange={() => setSelectedPhoto(null)}>
          <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
              <DialogTitle>{selectedPhoto.title}</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="relative">
                <img
                  src={selectedPhoto.url || "/placeholder.svg"}
                  alt={selectedPhoto.title}
                  className="w-full h-64 sm:h-80 object-cover rounded-lg"
                />
                <Button
                  onClick={() => handleLike(selectedPhoto.id)}
                  className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-sm hover:bg-black/70"
                  size="sm"
                >
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                  </svg>
                  {selectedPhoto.likes}
                </Button>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary/10 text-primary">{selectedPhoto.category}</Badge>
                  <span className="text-sm text-muted-foreground">
                    {new Date(selectedPhoto.createdAt).toLocaleDateString("pt-BR")}
                  </span>
                </div>
                {selectedPhoto.clientName && (
                  <p className="text-sm">
                    <span className="font-medium">Cliente:</span> {selectedPhoto.clientName}
                  </p>
                )}
                {selectedPhoto.description && (
                  <p className="text-sm text-muted-foreground">{selectedPhoto.description}</p>
                )}
                <div className="flex flex-wrap gap-1">
                  {selectedPhoto.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="text-xs">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
