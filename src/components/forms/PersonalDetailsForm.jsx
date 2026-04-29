import { usePortfolio } from '../../context/PortfolioContext';
import AIWriter from '../ui/AIWriter';
import { Input, TextArea } from '../ui/Input';

export default function PersonalDetailsForm() {
    const { userData, updateUserData, updateLink } = usePortfolio();

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <Input
                    label="Full Name"
                    value={userData.fullName}
                    onChange={e => updateUserData('fullName', e.target.value)}
                    placeholder="John Doe"
                />
                <Input
                    label="Email"
                    type="email"
                    value={userData.email}
                    onChange={e => updateUserData('email', e.target.value)}
                    placeholder="john@example.com"
                />
                <Input
                    label="Phone"
                    value={userData.phone}
                    onChange={e => updateUserData('phone', e.target.value)}
                    placeholder="+1 (555) 000-0000"
                />
                <Input
                    label="Title / Role"
                    value={userData.title || ''}
                    onChange={e => updateUserData('title', e.target.value)}
                    placeholder="e.g. Frontend Developer"
                />
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-end">
                    <label className="text-xs font-semibold uppercase tracking-wider text-gray-400 ml-1">About Me</label>
                    <AIWriter type="bio" onGenerate={(text) => updateUserData('about', text)} />
                </div>
                <TextArea
                    rows={4}
                    value={userData.about}
                    onChange={e => updateUserData('about', e.target.value)}
                    placeholder="I am a passionate developer with..."
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                <Input
                    label="LinkedIn URL"
                    value={userData.links.linkedin}
                    onChange={e => updateLink('linkedin', e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                />
                <Input
                    label="GitHub URL"
                    value={userData.links.github}
                    onChange={e => updateLink('github', e.target.value)}
                    placeholder="https://github.com/..."
                />
                <Input
                    label="Instagram URL"
                    value={userData.links.instagram}
                    onChange={e => updateLink('instagram', e.target.value)}
                    placeholder="https://instagram.com/..."
                />
                <Input
                    label="Facebook URL"
                    value={userData.links.facebook}
                    onChange={e => updateLink('facebook', e.target.value)}
                    placeholder="https://facebook.com/..."
                />
            </div>
        </div>
    );
}
