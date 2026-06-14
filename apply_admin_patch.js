const fs = require('fs');

const filePath = 'src/pages/Admin.tsx';
let content = fs.readFileSync(filePath, 'utf8');

content = content.replace(
    /import \{\s*Plus, Pencil, Trash2, Save, X, ArrowLeft, Briefcase, MessageSquareQuote, CreditCard,\s*CheckCircle2, Star, AlertTriangle, Upload, ImageIcon\s*\} from 'lucide-react';/,
    `import {
    Plus, Pencil, Trash2, Save, X, ArrowLeft, Briefcase, MessageSquareQuote, CreditCard,
    CheckCircle2, Star, AlertTriangle, Upload, ImageIcon, Video as VideoIcon
} from 'lucide-react';`
);

content = content.replace(
    /getPricingPlans, addPricingPlan, updatePricingPlan, deletePricingPlan,\s*seedDatabase, type Project, type Testimonial, type PricingPlan,/,
    `getPricingPlans, addPricingPlan, updatePricingPlan, deletePricingPlan,
    getVideos, addVideo, updateVideo, deleteVideo,
    seedDatabase, type Project, type Testimonial, type PricingPlan, type Video,`
);

content = content.replace(
    /type Tab = 'projects' \| 'testimonials' \| 'pricing';/,
    `type Tab = 'projects' | 'testimonials' | 'pricing' | 'videos';`
);

content = content.replace(
    /    \/\/ Pricing state\n    const \[pricingPlans, setPricingPlans\] = useState<PricingPlan\[\]>\(\[\]\);\n    const \[editingPlan, setEditingPlan\] = useState<PricingPlan \| null>\(null\);\n    const \[planForm, setPlanForm\] = useState\(\{ name: '', price: '', description: '', features: '', popular: false \}\);/,
    `    // Pricing state
    const [pricingPlans, setPricingPlans] = useState<PricingPlan[]>([]);
    const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
    const [planForm, setPlanForm] = useState({ name: '', price: '', description: '', features: '', popular: false });

    // Videos state
    const [videos, setVideos] = useState<Video[]>([]);
    const [editingVideo, setEditingVideo] = useState<Video | null>(null);
    const [videoForm, setVideoForm] = useState({ title: '', description: '', category: '', goal: '', platform: '', video_url: '', section: 'local' });
    const [videoFile, setVideoFile] = useState<File | null>(null);`
);

content = content.replace(
    /        const \[projData, testData, pricingData\] = await Promise.all\(\[\n            getProjects\(\),\n            getTestimonials\(\),\n            getPricingPlans\(\),\n        \]\);\n        setProjects\(projData\);\n        setTestimonials\(testData\);\n        setPricingPlans\(pricingData\);/,
    `        const [projData, testData, pricingData, videosData] = await Promise.all([
            getProjects(),
            getTestimonials(),
            getPricingPlans(),
            getVideos(),
        ]);
        setProjects(projData);
        setTestimonials(testData);
        setPricingPlans(pricingData);
        setVideos(videosData);`
);

content = content.replace(
    /    const resetPlanForm = \(\) => \{\n        setEditingPlan\(null\);\n        setPlanForm\(\{ name: '', price: '', description: '', features: '', popular: false \}\);\n        setShowModal\(false\);\n    \};/,
    `    const resetPlanForm = () => {
        setEditingPlan(null);
        setPlanForm({ name: '', price: '', description: '', features: '', popular: false });
        setShowModal(false);
    };

    // ──── Video CRUD ────
    const handleSaveVideo = async () => {
        if (!videoForm.title || !videoForm.section) {
            showToast('Please fill all required fields', 'error');
            return;
        }
        if (editingVideo) {
            const result = await updateVideo(editingVideo.id, videoForm);
            if (result.error) {
                showToast(\`Failed to update video: \${result.error}\`, 'error');
                return;
            }
            showToast('Video updated successfully');
        } else {
            showToast('Uploading video... please wait', 'success');
            const result = await addVideo(videoForm, videoFile || undefined);
            if (result.error) {
                showToast(\`Failed to add video: \${result.error}\`, 'error');
                return;
            }
            showToast('Video added successfully');
        }
        resetVideoForm();
        await refreshData();
    };

    const handleEditVideo = (v: Video) => {
        setEditingVideo(v);
        setVideoForm({ title: v.title, description: v.description, category: v.category, goal: v.goal || '', platform: v.platform || '', video_url: v.video_url, section: v.section });
        setVideoFile(null);
        setShowModal(true);
    };

    const resetVideoForm = () => {
        setEditingVideo(null);
        setVideoForm({ title: '', description: '', category: '', goal: '', platform: '', video_url: '', section: 'local' });
        setVideoFile(null);
        setShowModal(false);
    };

    const handleVideoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        if (!file.type.startsWith('video/')) {
            showToast('Please upload a video file', 'error');
            return;
        }
        setVideoFile(file);
    };`
);

content = content.replace(
    /        \} else if \(type === 'testimonials'\) \{\n            const result = await deleteTestimonial\(id\);\n            if \(result.error\) \{\n                showToast\(\`Failed to delete testimonial: \$\{result.error\}\`, 'error'\);\n            \} else \{\n                showToast\('Testimonial deleted'\);\n            \}\n        \} else \{\n            const result = await deletePricingPlan\(id\);/,
    `        } else if (type === 'testimonials') {
            const result = await deleteTestimonial(id);
            if (result.error) {
                showToast(\`Failed to delete testimonial: \${result.error}\`, 'error');
            } else {
                showToast('Testimonial deleted');
            }
        } else if (type === 'videos') {
            const result = await deleteVideo(id);
            if (result.error) {
                showToast(\`Failed to delete video: \${result.error}\`, 'error');
            } else {
                showToast('Video deleted');
            }
        } else {
            const result = await deletePricingPlan(id);`
);

content = content.replace(
    /        if \(tab === 'projects'\) resetProjectForm\(\);\n        else if \(tab === 'testimonials'\) resetTestimonialForm\(\);\n        else resetPlanForm\(\);/,
    `        if (tab === 'projects') resetProjectForm();
        else if (tab === 'testimonials') resetTestimonialForm();
        else if (tab === 'videos') resetVideoForm();
        else resetPlanForm();`
);

content = content.replace(
    /        if \(tab === 'projects'\) resetProjectForm\(\);\n        else if \(tab === 'testimonials'\) resetTestimonialForm\(\);\n        else resetPlanForm\(\);/,
    `        if (tab === 'projects') resetProjectForm();
        else if (tab === 'testimonials') resetTestimonialForm();
        else if (tab === 'videos') resetVideoForm();
        else resetPlanForm();`
);

content = content.replace(
    /        \{ key: 'pricing', label: 'Pricing', icon: CreditCard, count: pricingPlans.length \},\n    \];/,
    `        { key: 'pricing', label: 'Pricing', icon: CreditCard, count: pricingPlans.length },
        { key: 'videos', label: 'Videos', icon: VideoIcon, count: videos.length },
    ];`
);

content = content.replace(
    /                                \<\/div>\n                            \)\}\n                        \<\/motion.div>\n                    \)\}/,
    `                                </div>
                            )}
                        </motion.div>
                    )}

                    {tab === 'videos' && (
                        <motion.div key="videos" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }}>
                            {videos.length === 0 ? (
                                <EmptyState label="videos" onAdd={openAddModal} />
                            ) : (
                                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                                    {videos.map((v) => (
                                        <div key={v.id} className="group relative rounded-2xl border border-border bg-card overflow-hidden hover:border-primary/30 transition-all duration-300 shadow-sm hover:shadow-md">
                                            <div className="aspect-video bg-muted flex items-center justify-center relative overflow-hidden">
                                                <video src={v.video_url} className="absolute inset-0 w-full h-full object-cover" muted loop playsInline />
                                            </div>
                                            <div className="p-5">
                                                <span className="text-xs font-medium text-primary uppercase tracking-wider">{v.section} - {v.category}</span>
                                                <h3 className="text-lg font-semibold text-foreground mt-1 mb-2">{v.title}</h3>
                                            </div>
                                            <div className="absolute top-3 right-3 flex gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                <button onClick={() => setDeleteConfirm({ type: 'videos', id: v.id })} className="p-2 rounded-lg bg-background/90 backdrop-blur-sm border border-border text-destructive hover:bg-destructive hover:text-destructive-foreground hover:border-destructive transition-all" title="Delete">
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}`
);

content = content.replace(
    /                                    \{tab === 'pricing' && \(editingPlan \? 'Edit Pricing Plan' : 'Add Pricing Plan'\)\}\n                                \<\/h2>/,
    `                                    {tab === 'pricing' && (editingPlan ? 'Edit Pricing Plan' : 'Add Pricing Plan')}
                                    {tab === 'videos' && (editingVideo ? 'Edit Video' : 'Add Video')}
                                </h2>`
);

content = content.replace(
    /                                        \<\/div>\n                                    \<\/>\n                                \)\}\n                            \<\/div>\n\n                            \<div className="flex items-center justify-end gap-3 p-6 border-t border-border">/,
    `                                        </div>
                                    </>
                                )}

                                {tab === 'videos' && (
                                    <>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Section *</label>
                                            <select value={videoForm.section} onChange={(e) => setVideoForm({ ...videoForm, section: e.target.value })} className={inputClass}>
                                                <option value="local">Local Brands</option>
                                                <option value="online">Online / D2C Brands</option>
                                                <option value="bts_cafe">BTS - Cafe Visit</option>
                                                <option value="bts_salon">BTS - Salon Visit</option>
                                                <option value="bts_shop">BTS - Shop Visit</option>
                                                <option value="bts_ugc">BTS - UGC Video</option>
                                                <option value="bts_skin">BTS - Skin Care</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Title *</label>
                                            <input value={videoForm.title} onChange={(e) => setVideoForm({ ...videoForm, title: e.target.value })} placeholder="e.g. Authentic UGC" className={inputClass} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Category</label>
                                            <input value={videoForm.category} onChange={(e) => setVideoForm({ ...videoForm, category: e.target.value })} placeholder="e.g. Testimonial" className={inputClass} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Description</label>
                                            <textarea value={videoForm.description} onChange={(e) => setVideoForm({ ...videoForm, description: e.target.value })} rows={2} className={textareaClass} />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-foreground mb-1.5">Video Upload</label>
                                            {!editingVideo && (
                                                <input type="file" accept="video/*" onChange={handleVideoUpload} className={inputClass} />
                                            )}
                                            {videoFile && <p className="text-xs text-muted-foreground mt-2">Selected: {videoFile.name}</p>}
                                            {videoForm.video_url && <p className="text-xs text-muted-foreground mt-2">Current URL: {videoForm.video_url}</p>}
                                        </div>
                                    </>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-3 p-6 border-t border-border">`
);

content = content.replace(
    /                                        if \(tab === 'projects'\) handleSaveProject\(\);\n                                        else if \(tab === 'testimonials'\) handleSaveTestimonial\(\);\n                                        else handleSavePlan\(\);\n                                    \}\}/,
    `                                        if (tab === 'projects') handleSaveProject();
                                        else if (tab === 'testimonials') handleSaveTestimonial();
                                        else if (tab === 'videos') handleSaveVideo();
                                        else handleSavePlan();
                                    }}`
);

content = content.replace(
    /                                    \{\(editingProject \|\| editingTestimonial \|\| editingPlan\) \? 'Update' : 'Save'\}/,
    `                                    {(editingProject || editingTestimonial || editingPlan || editingVideo) ? 'Update' : 'Save'}`
);

fs.writeFileSync(filePath, content, 'utf8');
console.log('Patch applied successfully.');
