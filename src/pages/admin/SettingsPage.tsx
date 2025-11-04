// src/components/admin/SettingsPage.tsx
"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardHeader, 
  CardTitle,
  CardFooter 
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { 
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
} from "@/components/ui/alert-dialog";
import { 
  Settings, 
  Save, 
  RefreshCw, 
  Mail, 
  Shield, 
  Database, 
  Globe,
  TestTube,
  Download,
  AlertTriangle,
  CheckCircle2,
  XCircle
} from "lucide-react";
import { 
  fetchAppSettings,
  updateAppSettings,
  fetchEmailSettings,
  updateEmailSettings,
  fetchSecuritySettings,
  updateSecuritySettings,
  fetchBackupSettings,
  updateBackupSettings,
  testEmailConfig,
  executeBackup,
  resetToDefaults,
  type AppSettings,
  type EmailSettings,
  type SecuritySettings,
  type BackupSettings
} from "@/services/settingsService";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("general");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testingEmail, setTestingEmail] = useState(false);
  const [executingBackup, setExecutingBackup] = useState(false);

  // États pour les différents paramètres
  const [appSettings, setAppSettings] = useState<AppSettings>({
    id: 1,
    site_name: "",
    site_description: "",
    admin_email: "",
    items_per_page: 20,
    allow_registration: true,
    require_email_verification: true,
    maintenance_mode: false,
    created_at: "",
    updated_at: ""
  });

  const [emailSettings, setEmailSettings] = useState<EmailSettings>({
    id: 1,
    smtp_host: "",
    smtp_port: 587,
    smtp_username: "",
    smtp_password: "",
    from_email: "",
    from_name: "",
    use_tls: true
  });

  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>({
    id: 1,
    max_login_attempts: 5,
    lockout_duration: 30,
    password_min_length: 8,
    require_special_char: true,
    require_numbers: true,
    require_uppercase: true,
    session_timeout: 60
  });

  const [backupSettings, setBackupSettings] = useState<BackupSettings>({
    id: 1,
    auto_backup: false,
    backup_frequency: "weekly",
    backup_time: "02:00",
    keep_backups: 30,
    last_backup: null,
    next_backup: null
  });

  // Charger tous les paramètres
  const loadSettings = async () => {
    try {
      setLoading(true);
      const [app, email, security, backup] = await Promise.all([
        fetchAppSettings(),
        fetchEmailSettings(),
        fetchSecuritySettings(),
        fetchBackupSettings()
      ]);

      setAppSettings(app);
      setEmailSettings(email);
      setSecuritySettings(security);
      setBackupSettings(backup);
    } catch (error) {
      console.error("Erreur lors du chargement des paramètres:", error);
      toast.error("Erreur lors du chargement des paramètres");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  // Sauvegarder les paramètres généraux
  const saveAppSettings = async () => {
    try {
      setSaving(true);
      const updated = await updateAppSettings(appSettings);
      setAppSettings(updated);
      toast.success("Paramètres généraux sauvegardés");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde des paramètres");
    } finally {
      setSaving(false);
    }
  };

  // Sauvegarder les paramètres email
  const saveEmailSettings = async () => {
    try {
      setSaving(true);
      const updated = await updateEmailSettings(emailSettings);
      setEmailSettings(updated);
      toast.success("Paramètres email sauvegardés");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde des paramètres email");
    } finally {
      setSaving(false);
    }
  };

  // Sauvegarder les paramètres de sécurité
  const saveSecuritySettings = async () => {
    try {
      setSaving(true);
      const updated = await updateSecuritySettings(securitySettings);
      setSecuritySettings(updated);
      toast.success("Paramètres de sécurité sauvegardés");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde des paramètres de sécurité");
    } finally {
      setSaving(false);
    }
  };

  // Sauvegarder les paramètres de sauvegarde
  const saveBackupSettings = async () => {
    try {
      setSaving(true);
      const updated = await updateBackupSettings(backupSettings);
      setBackupSettings(updated);
      toast.success("Paramètres de sauvegarde sauvegardés");
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de la sauvegarde des paramètres de sauvegarde");
    } finally {
      setSaving(false);
    }
  };

  // Tester la configuration email
  const testEmail = async () => {
    try {
      setTestingEmail(true);
      const result = await testEmailConfig();
      if (result.success) {
        toast.success("Test email réussi !");
      } else {
        toast.error(`Échec du test email: ${result.message}`);
      }
    } catch (error) {
      console.error("Erreur lors du test email:", error);
      toast.error("Erreur lors du test de la configuration email");
    } finally {
      setTestingEmail(false);
    }
  };

  // Exécuter une sauvegarde manuelle
  const executeManualBackup = async () => {
    try {
      setExecutingBackup(true);
      const result = await executeBackup();
      if (result.success) {
        toast.success("Sauvegarde exécutée avec succès");
        // Recharger les paramètres pour mettre à jour les dates
        loadSettings();
      } else {
        toast.error(`Échec de la sauvegarde: ${result.message}`);
      }
    } catch (error) {
      console.error("Erreur lors de la sauvegarde:", error);
      toast.error("Erreur lors de l'exécution de la sauvegarde");
    } finally {
      setExecutingBackup(false);
    }
  };

  // Réinitialiser les paramètres par défaut
  const handleResetToDefaults = async () => {
    try {
      await resetToDefaults();
      await loadSettings();
      toast.success("Paramètres réinitialisés aux valeurs par défaut");
    } catch (error) {
      console.error("Erreur lors de la réinitialisation:", error);
      toast.error("Erreur lors de la réinitialisation des paramètres");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64 flex-col">
        <RefreshCw className="h-8 w-8 animate-spin mb-4" />
        <p>Chargement des paramètres...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* En-tête */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold">Paramètres de l'application</h1>
          <p className="text-sm text-muted-foreground">
            Gérez les paramètres généraux, la sécurité, les emails et les sauvegardes
          </p>
        </div>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button variant="outline" className="w-full lg:w-auto">
              <RefreshCw className="h-4 w-4 mr-2" />
              Réinitialiser
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Réinitialiser les paramètres</AlertDialogTitle>
              <AlertDialogDescription>
                Êtes-vous sûr de vouloir réinitialiser tous les paramètres aux valeurs par défaut ? 
                Cette action est irréversible.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleResetToDefaults}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              >
                Réinitialiser
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Onglets principaux */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid grid-cols-2 lg:grid-cols-4 w-full max-w-2xl">
          <TabsTrigger value="general" className="flex items-center gap-2">
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline">Général</span>
          </TabsTrigger>
          <TabsTrigger value="email" className="flex items-center gap-2">
            <Mail className="h-4 w-4" />
            <span className="hidden sm:inline">Email</span>
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2">
            <Shield className="h-4 w-4" />
            <span className="hidden sm:inline">Sécurité</span>
          </TabsTrigger>
          <TabsTrigger value="backup" className="flex items-center gap-2">
            <Database className="h-4 w-4" />
            <span className="hidden sm:inline">Sauvegarde</span>
          </TabsTrigger>
        </TabsList>

        {/* Onglet Général */}
        <TabsContent value="general" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5" />
                Paramètres généraux
              </CardTitle>
              <CardDescription>
                Configuration générale de l'application
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="site_name">Nom du site</Label>
                    <Input
                      id="site_name"
                      value={appSettings.site_name}
                      onChange={(e) => setAppSettings(prev => ({ ...prev, site_name: e.target.value }))}
                      placeholder="Nom de votre application"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="admin_email">Email administrateur</Label>
                    <Input
                      id="admin_email"
                      type="email"
                      value={appSettings.admin_email}
                      onChange={(e) => setAppSettings(prev => ({ ...prev, admin_email: e.target.value }))}
                      placeholder="admin@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="items_per_page">Éléments par page</Label>
                    <Input
                      id="items_per_page"
                      type="number"
                      min="5"
                      max="100"
                      value={appSettings.items_per_page}
                      onChange={(e) => setAppSettings(prev => ({ ...prev, items_per_page: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="site_description">Description du site</Label>
                  <Textarea
                    id="site_description"
                    value={appSettings.site_description}
                    onChange={(e) => setAppSettings(prev => ({ ...prev, site_description: e.target.value }))}
                    placeholder="Description de votre application"
                    rows={4}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="allow_registration">Autoriser l'inscription</Label>
                    <p className="text-sm text-muted-foreground">
                      Permettre aux nouveaux utilisateurs de s'inscrire
                    </p>
                  </div>
                  <Switch
                    id="allow_registration"
                    checked={appSettings.allow_registration}
                    onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, allow_registration: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="require_email_verification">Vérification email requise</Label>
                    <p className="text-sm text-muted-foreground">
                      Les utilisateurs doivent vérifier leur email pour activer leur compte
                    </p>
                  </div>
                  <Switch
                    id="require_email_verification"
                    checked={appSettings.require_email_verification}
                    onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, require_email_verification: checked }))}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label htmlFor="maintenance_mode">Mode maintenance</Label>
                    <p className="text-sm text-muted-foreground">
                      Mettre l'application en mode maintenance
                    </p>
                  </div>
                  <Switch
                    id="maintenance_mode"
                    checked={appSettings.maintenance_mode}
                    onCheckedChange={(checked) => setAppSettings(prev => ({ ...prev, maintenance_mode: checked }))}
                  />
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={saveAppSettings} disabled={saving} className="w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder les paramètres"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Onglet Email */}
        <TabsContent value="email" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="h-5 w-5" />
                Configuration SMTP
              </CardTitle>
              <CardDescription>
                Paramètres pour l'envoi d'emails
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="smtp_host">Serveur SMTP</Label>
                    <Input
                      id="smtp_host"
                      value={emailSettings.smtp_host}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, smtp_host: e.target.value }))}
                      placeholder="smtp.example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="smtp_port">Port SMTP</Label>
                    <Input
                      id="smtp_port"
                      type="number"
                      value={emailSettings.smtp_port}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, smtp_port: parseInt(e.target.value) }))}
                      placeholder="587"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="smtp_username">Nom d'utilisateur</Label>
                    <Input
                      id="smtp_username"
                      value={emailSettings.smtp_username}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, smtp_username: e.target.value }))}
                      placeholder="user@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="smtp_password">Mot de passe</Label>
                    <Input
                      id="smtp_password"
                      type="password"
                      value={emailSettings.smtp_password}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, smtp_password: e.target.value }))}
                      placeholder="Votre mot de passe SMTP"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="from_email">Email expéditeur</Label>
                    <Input
                      id="from_email"
                      type="email"
                      value={emailSettings.from_email}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, from_email: e.target.value }))}
                      placeholder="noreply@example.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="from_name">Nom expéditeur</Label>
                    <Input
                      id="from_name"
                      value={emailSettings.from_name}
                      onChange={(e) => setEmailSettings(prev => ({ ...prev, from_name: e.target.value }))}
                      placeholder="Nom de votre application"
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <div className="space-y-0.5">
                      <Label htmlFor="use_tls">Utiliser TLS</Label>
                      <p className="text-sm text-muted-foreground">
                        Activer le chiffrement TLS
                      </p>
                    </div>
                    <Switch
                      id="use_tls"
                      checked={emailSettings.use_tls}
                      onCheckedChange={(checked) => setEmailSettings(prev => ({ ...prev, use_tls: checked }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-3">
              <Button onClick={saveEmailSettings} disabled={saving} className="w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder"}
              </Button>
              <Button 
                onClick={testEmail} 
                disabled={testingEmail || saving}
                variant="outline"
                className="w-full sm:w-auto"
              >
                <TestTube className="h-4 w-4 mr-2" />
                {testingEmail ? "Test en cours..." : "Tester la configuration"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Onglet Sécurité */}
        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Paramètres de sécurité
              </CardTitle>
              <CardDescription>
                Configuration de la sécurité et des authentifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="max_login_attempts">Tentatives de connexion max</Label>
                    <Input
                      id="max_login_attempts"
                      type="number"
                      min="1"
                      max="10"
                      value={securitySettings.max_login_attempts}
                      onChange={(e) => setSecuritySettings(prev => ({ ...prev, max_login_attempts: parseInt(e.target.value) }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="lockout_duration">Durée de verrouillage (minutes)</Label>
                    <Input
                      id="lockout_duration"
                      type="number"
                      min="1"
                      max="1440"
                      value={securitySettings.lockout_duration}
                      onChange={(e) => setSecuritySettings(prev => ({ ...prev, lockout_duration: parseInt(e.target.value) }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password_min_length">Longueur min. mot de passe</Label>
                    <Input
                      id="password_min_length"
                      type="number"
                      min="6"
                      max="32"
                      value={securitySettings.password_min_length}
                      onChange={(e) => setSecuritySettings(prev => ({ ...prev, password_min_length: parseInt(e.target.value) }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="session_timeout">Timeout session (minutes)</Label>
                    <Input
                      id="session_timeout"
                      type="number"
                      min="5"
                      max="1440"
                      value={securitySettings.session_timeout}
                      onChange={(e) => setSecuritySettings(prev => ({ ...prev, session_timeout: parseInt(e.target.value) }))}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="require_special_char">Caractère spécial requis</Label>
                      <p className="text-sm text-muted-foreground">
                        Le mot de passe doit contenir au moins un caractère spécial
                      </p>
                    </div>
                    <Switch
                      id="require_special_char"
                      checked={securitySettings.require_special_char}
                      onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, require_special_char: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="require_numbers">Chiffre requis</Label>
                      <p className="text-sm text-muted-foreground">
                        Le mot de passe doit contenir au moins un chiffre
                      </p>
                    </div>
                    <Switch
                      id="require_numbers"
                      checked={securitySettings.require_numbers}
                      onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, require_numbers: checked }))}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="require_uppercase">Majuscule requise</Label>
                      <p className="text-sm text-muted-foreground">
                        Le mot de passe doit contenir au moins une majuscule
                      </p>
                    </div>
                    <Switch
                      id="require_uppercase"
                      checked={securitySettings.require_uppercase}
                      onCheckedChange={(checked) => setSecuritySettings(prev => ({ ...prev, require_uppercase: checked }))}
                    />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={saveSecuritySettings} disabled={saving} className="w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder les paramètres"}
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        {/* Onglet Sauvegarde */}
        <TabsContent value="backup" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Database className="h-5 w-5" />
                Gestion des sauvegardes
              </CardTitle>
              <CardDescription>
                Configuration des sauvegardes automatiques et manuelles
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label htmlFor="auto_backup">Sauvegarde automatique</Label>
                      <p className="text-sm text-muted-foreground">
                        Activer les sauvegardes automatiques
                      </p>
                    </div>
                    <Switch
                      id="auto_backup"
                      checked={backupSettings.auto_backup}
                      onCheckedChange={(checked) => setBackupSettings(prev => ({ ...prev, auto_backup: checked }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup_frequency">Fréquence</Label>
                    <Select
                      value={backupSettings.backup_frequency}
                      onValueChange={(value) => setBackupSettings(prev => ({ ...prev, backup_frequency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="daily">Quotidienne</SelectItem>
                        <SelectItem value="weekly">Hebdomadaire</SelectItem>
                        <SelectItem value="monthly">Mensuelle</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backup_time">Heure de sauvegarde</Label>
                    <Input
                      id="backup_time"
                      type="time"
                      value={backupSettings.backup_time}
                      onChange={(e) => setBackupSettings(prev => ({ ...prev, backup_time: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="keep_backups">Conserver les sauvegardes (jours)</Label>
                    <Input
                      id="keep_backups"
                      type="number"
                      min="1"
                      max="365"
                      value={backupSettings.keep_backups}
                      onChange={(e) => setBackupSettings(prev => ({ ...prev, keep_backups: parseInt(e.target.value) }))}
                    />
                  </div>

                  {/* Statut des sauvegardes */}
                  <div className="space-y-3 p-4 border rounded-lg bg-muted/50">
                    <h4 className="font-semibold text-sm">Statut des sauvegardes</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span>Dernière sauvegarde:</span>
                        <span className={!backupSettings.last_backup ? "text-muted-foreground" : "text-green-600"}>
                          {backupSettings.last_backup 
                            ? new Date(backupSettings.last_backup).toLocaleString('fr-FR')
                            : "Jamais"
                          }
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Prochaine sauvegarde:</span>
                        <span className={!backupSettings.next_backup ? "text-muted-foreground" : "text-blue-600"}>
                          {backupSettings.next_backup 
                            ? new Date(backupSettings.next_backup).toLocaleString('fr-FR')
                            : "Non planifiée"
                          }
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col sm:flex-row gap-3">
              <Button onClick={saveBackupSettings} disabled={saving} className="w-full sm:w-auto">
                <Save className="h-4 w-4 mr-2" />
                {saving ? "Sauvegarde..." : "Sauvegarder"}
              </Button>
              <Button 
                onClick={executeManualBackup} 
                disabled={executingBackup || saving}
                variant="outline"
                className="w-full sm:w-auto"
              >
                <Download className="h-4 w-4 mr-2" />
                {executingBackup ? "Sauvegarde..." : "Sauvegarde manuelle"}
              </Button>
            </CardFooter>
          </Card>

          {/* Avertissement important */}
          <Card className="border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                <div className="space-y-1">
                  <h4 className="font-semibold text-yellow-800">Recommandations de sécurité</h4>
                  <p className="text-sm text-yellow-700">
                    • Stockez les sauvegardes dans un emplacement sécurisé<br/>
                    • Testez régulièrement la restauration des sauvegardes<br/>
                    • Chiffrez les sauvegardes contenant des données sensibles
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}