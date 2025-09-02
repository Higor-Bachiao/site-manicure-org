"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

interface Appointment {
  id: string
  clientName: string
  service: string
  time: string
  duration: number
  phone: string
  notes?: string
  status: "confirmed" | "pending" | "completed"
}

export function SchedulingView() {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])
  const [appointments, setAppointments] = useState<Appointment[]>([
    {
      id: "1",
      clientName: "Ana Silva",
      service: "Manicure + Esmaltação",
      time: "09:00",
      duration: 60,
      phone: "(11) 99999-9999",
      status: "confirmed",
    },
    {
      id: "2",
      clientName: "Maria Santos",
      service: "Pedicure Completa",
      time: "10:30",
      duration: 90,
      phone: "(11) 88888-8888",
      notes: "Cliente prefere esmalte vermelho",
      status: "confirmed",
    },
    {
      id: "3",
      clientName: "Julia Costa",
      service: "Nail Art",
      time: "14:00",
      duration: 120,
      phone: "(11) 77777-7777",
      status: "pending",
    },
  ])

  const [newAppointment, setNewAppointment] = useState({
    clientName: "",
    service: "",
    time: "",
    duration: 60,
    phone: "",
    notes: "",
  })

  const services = [
    { name: "Manicure Simples", duration: 45 },
    { name: "Manicure + Esmaltação", duration: 60 },
    { name: "Pedicure Simples", duration: 60 },
    { name: "Pedicure Completa", duration: 90 },
    { name: "Nail Art", duration: 120 },
    { name: "Alongamento", duration: 150 },
    { name: "Manutenção", duration: 90 },
  ]

  const timeSlots = [
    "08:00",
    "08:30",
    "09:00",
    "09:30",
    "10:00",
    "10:30",
    "11:00",
    "11:30",
    "12:00",
    "12:30",
    "13:00",
    "13:30",
    "14:00",
    "14:30",
    "15:00",
    "15:30",
    "16:00",
    "16:30",
    "17:00",
    "17:30",
    "18:00",
    "18:30",
    "19:00",
  ]

  const handleAddAppointment = () => {
    if (newAppointment.clientName && newAppointment.service && newAppointment.time) {
      const appointment: Appointment = {
        id: Date.now().toString(),
        ...newAppointment,
        status: "confirmed",
      }
      setAppointments([...appointments, appointment])
      setNewAppointment({
        clientName: "",
        service: "",
        time: "",
        duration: 60,
        phone: "",
        notes: "",
      })
    }
  }

  const handleDeleteAppointment = (appointmentId: string) => {
    setAppointments(appointments.filter((appointment) => appointment.id !== appointmentId))
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 border-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "completed":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const todayAppointments = appointments
    .filter((apt) => {
      // In a real app, you'd filter by the selected date
      return true
    })
    .sort((a, b) => a.time.localeCompare(b.time))

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Agendamentos</h2>
          <p className="text-muted-foreground">Gerencie seus horários e clientes</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-primary hover:bg-primary/90">
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Novo Agendamento
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Novo Agendamento</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="clientName">Nome da Cliente</Label>
                <Input
                  id="clientName"
                  value={newAppointment.clientName}
                  onChange={(e) => setNewAppointment({ ...newAppointment, clientName: e.target.value })}
                  placeholder="Digite o nome da cliente"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  value={newAppointment.phone}
                  onChange={(e) => setNewAppointment({ ...newAppointment, phone: e.target.value })}
                  placeholder="(11) 99999-9999"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="service">Serviço</Label>
                <Select
                  onValueChange={(value) => {
                    const service = services.find((s) => s.name === value)
                    setNewAppointment({
                      ...newAppointment,
                      service: value,
                      duration: service?.duration || 60,
                    })
                  }}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o serviço" />
                  </SelectTrigger>
                  <SelectContent>
                    {services.map((service) => (
                      <SelectItem key={service.name} value={service.name}>
                        {service.name} ({service.duration}min)
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Horário</Label>
                <Select onValueChange={(value) => setNewAppointment({ ...newAppointment, time: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Selecione o horário" />
                  </SelectTrigger>
                  <SelectContent>
                    {timeSlots.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Observações</Label>
                <Textarea
                  id="notes"
                  value={newAppointment.notes}
                  onChange={(e) => setNewAppointment({ ...newAppointment, notes: e.target.value })}
                  placeholder="Observações especiais..."
                  rows={3}
                />
              </div>
              <Button onClick={handleAddAppointment} className="w-full">
                Agendar
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card className="border-border/50">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Agenda do Dia</CardTitle>
                <Input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-auto"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {todayAppointments.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <svg
                      className="w-12 h-12 mx-auto mb-4 opacity-50"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                      />
                    </svg>
                    <p>Nenhum agendamento para hoje</p>
                  </div>
                ) : (
                  todayAppointments.map((appointment) => (
                    <div
                      key={appointment.id}
                      className="flex items-center gap-4 p-4 border border-border/50 rounded-lg hover:bg-muted/30 transition-colors"
                    >
                      <div className="text-sm font-mono text-muted-foreground min-w-[60px]">{appointment.time}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-medium text-foreground">{appointment.clientName}</h4>
                          <span
                            className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(appointment.status)}`}
                          >
                            {appointment.status === "confirmed"
                              ? "Confirmado"
                              : appointment.status === "pending"
                                ? "Pendente"
                                : "Concluído"}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground">{appointment.service}</p>
                        <p className="text-xs text-muted-foreground">{appointment.phone}</p>
                        {appointment.notes && (
                          <p className="text-xs text-muted-foreground mt-1 italic">{appointment.notes}</p>
                        )}
                      </div>
                      <div className="text-sm text-muted-foreground">{appointment.duration}min</div>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                              />
                            </svg>
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Excluir agendamento</AlertDialogTitle>
                            <AlertDialogDescription>
                              Tem certeza que deseja excluir o agendamento de {appointment.clientName}? Esta ação não
                              pode ser desfeita.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancelar</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => handleDeleteAppointment(appointment.id)}
                              className="bg-destructive hover:bg-destructive/90"
                            >
                              Excluir
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Resumo do Dia</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Total de Agendamentos</span>
                <span className="font-semibold text-foreground">{todayAppointments.length}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Confirmados</span>
                <span className="font-semibold text-green-600">
                  {todayAppointments.filter((a) => a.status === "confirmed").length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Pendentes</span>
                <span className="font-semibold text-yellow-600">
                  {todayAppointments.filter((a) => a.status === "pending").length}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted-foreground">Receita Estimada</span>
                <span className="font-semibold text-primary">R$ 480</span>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50">
            <CardHeader>
              <CardTitle className="text-lg">Horários Livres</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {["11:30", "13:30", "15:30", "17:30"].map((time) => (
                  <div key={time} className="flex items-center justify-between p-2 bg-muted/30 rounded text-sm">
                    <span className="font-mono">{time}</span>
                    <span className="text-muted-foreground">Disponível</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
