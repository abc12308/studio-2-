
"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PlusCircle, Trash2, Clipboard } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type Skill = {
  id: number;
  name: string;
  proficiency: 'Novice' | 'Intermediate' | 'Advanced' | 'Expert';
};

const defaultProficiency = 'Intermediate';

export function SkillsAssessmentForm() {
  const [skills, setSkills] = useState<Skill[]>([
    { id: 1, name: "JavaScript", proficiency: "Advanced" },
    { id: 2, name: "React", proficiency: "Expert" },
    { id: 3, name: "Python", proficiency: "Intermediate" },
  ]);
  const [newSkillName, setNewSkillName] = useState("");
  const { toast } = useToast();

  const handleAddSkill = () => {
    if (newSkillName.trim() === "") return;
    setSkills([...skills, { id: Date.now(), name: newSkillName, proficiency: defaultProficiency }]);
    setNewSkillName("");
  };

  const handleRemoveSkill = (id: number) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };
  
  const handleProficiencyChange = (id: number, proficiency: Skill['proficiency']) => {
    setSkills(skills.map(skill => skill.id === id ? { ...skill, proficiency } : skill));
  };

  const handleCopyToClipboard = () => {
    const skillsText = skills.map(s => `${s.name} (${s.proficiency})`).join(', ');
    navigator.clipboard.writeText(skillsText);
    toast({
      title: "Skills Copied!",
      description: "Your skills assessment has been copied to the clipboard.",
    });
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="space-y-6">
          <div className="flex gap-4 items-end">
            <div className="flex-grow space-y-2">
              <Label htmlFor="new-skill">Add a new skill</Label>
              <Input
                id="new-skill"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="e.g., Public Speaking"
                onKeyDown={(e) => e.key === 'Enter' && handleAddSkill()}
              />
            </div>
            <Button onClick={handleAddSkill}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add
            </Button>
          </div>
          
          <div className="space-y-4">
            {skills.map(skill => (
              <div key={skill.id} className="flex items-center gap-4 p-3 bg-secondary/50 rounded-lg">
                <span className="flex-grow font-medium">{skill.name}</span>
                <Select
                  value={skill.proficiency}
                  onValueChange={(value: Skill['proficiency']) => handleProficiencyChange(skill.id, value)}
                >
                  <SelectTrigger className="w-[180px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Novice">Novice</SelectItem>
                    <SelectItem value="Intermediate">Intermediate</SelectItem>
                    <SelectItem value="Advanced">Advanced</SelectItem>
                    <SelectItem value="Expert">Expert</SelectItem>
                  </SelectContent>
                </Select>
                <Button variant="ghost" size="icon" onClick={() => handleRemoveSkill(skill.id)} className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            ))}
             {skills.length === 0 && (
              <p className="text-center text-muted-foreground py-4">No skills added yet. Start by adding a skill above.</p>
            )}
          </div>
          
          {skills.length > 0 && (
            <div className="flex justify-end pt-4">
              <Button onClick={handleCopyToClipboard}>
                <Clipboard className="mr-2 h-4 w-4" />
                Copy for Upskilling Analysis
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
