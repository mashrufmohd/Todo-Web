import { motion } from 'framer-motion';
import { User, Mail, Save, Trash2, Download } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from '@/hooks/use-toast';
import { useProfile } from '@/hooks/useProfile';
import { Task } from '@/types/task';
import { useState } from 'react';

interface SettingsPageProps {
  tasks: Task[];
  onClearData: () => void;
}

export function SettingsPage({ tasks, onClearData }: SettingsPageProps) {
  const { toast } = useToast();
  const { profile, updateProfile } = useProfile();
  const [isOpen, setIsOpen] = useState(false);

  const saveProfile = async () => {
    await updateProfile({
      name: profile.name,
      email: profile.email,
    });
    toast({
      title: 'Profile saved',
      description: 'Your profile has been updated successfully.',
    });
  };

  const exportData = () => {
    const data = {
      exportDate: new Date().toISOString(),
      tasks: tasks,
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `taskflow-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast({
      title: 'Data exported',
      description: 'Your tasks have been exported to JSON.',
    });
  };

  const handleClearData = () => {
    onClearData();
    setIsOpen(false);
    toast({
      title: 'Data cleared',
      description: 'All tasks have been deleted.',
      variant: 'destructive',
    });
  };

  return (
    <div className="max-w-2xl space-y-6">
      {/* Profile Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl bg-card border border-border p-6 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Profile Settings</h3>
        
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Name
            </Label>
            <Input
              id="name"
              placeholder="Enter your name"
              value={profile.name}
              onChange={(e) => updateProfile({ name: e.target.value })}
              className="bg-muted/50 border-0"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="email" className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={profile.email}
              onChange={(e) => updateProfile({ email: e.target.value })}
              className="bg-muted/50 border-0"
            />
          </div>
          
          <Button onClick={saveProfile} className="gradient-primary text-white border-0">
            <Save className="h-4 w-4 mr-2" />
            Save Profile
          </Button>
        </div>
      </motion.div>

      {/* Data Management */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="rounded-2xl bg-card border border-border p-6 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">Data Management</h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 rounded-xl bg-muted/50">
            <div>
              <p className="font-medium text-foreground">Export Data</p>
              <p className="text-sm text-muted-foreground">Download all your tasks as JSON</p>
            </div>
            <Button variant="outline" onClick={exportData}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
          
          <div className="flex items-center justify-between p-4 rounded-xl bg-danger/5 border border-danger/20">
            <div>
              <p className="font-medium text-danger">Clear All Data</p>
              <p className="text-sm text-muted-foreground">Delete all tasks permanently</p>
            </div>
            <AlertDialog open={isOpen} onOpenChange={setIsOpen}>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Data
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Delete all tasks?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone. All your tasks will be permanently deleted.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <div className="flex gap-3 justify-end">
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction 
                    onClick={handleClearData}
                    className="bg-danger hover:bg-danger/90"
                  >
                    Delete All
                  </AlertDialogAction>
                </div>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </motion.div>

      {/* About */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl bg-card border border-border p-6 shadow-sm"
      >
        <h3 className="text-lg font-semibold text-foreground mb-4">About TaskFlow</h3>
        <p className="text-sm text-muted-foreground">
          TaskFlow is a modern productivity platform designed to help you manage tasks efficiently 
          with a beautiful, intuitive interface. Built with ❤️ using React and TypeScript.
        </p>
        <p className="text-xs text-muted-foreground mt-4">Version 1.0.0</p>
      </motion.div>
    </div>
  );
}