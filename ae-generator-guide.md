# AE Script Generator - Complete Usage Guide

*Your no-code solution for endless After Effects automation*

## 🚀 Quick Start

### How to Use the Web App

1. **Browse Templates**: Explore the 6 main categories in the left sidebar
2. **Drag & Drop**: Drag templates onto the main canvas to create workflow nodes
3. **Customize Parameters**: Select any node to edit its properties in the right panel
4. **Live Code Preview**: Watch your ExtendScript code generate in real-time
5. **Export Script**: Click "Export .jsx" to download your automation script

### Installing Generated Scripts in After Effects

1. **Save Script**: Download the generated .jsx file to your computer
2. **Copy to Scripts Folder**: Place it in your AE Scripts folder:
   - **Windows**: `Program Files\Adobe\Adobe After Effects [version]\Support Files\Scripts`
   - **Mac**: `Applications/Adobe After Effects [version]/Scripts`
3. **Enable Script Access**: In AE, go to `Edit > Preferences > Scripting & Expressions` and check "Allow Scripts to Write Files and Access Network"
4. **Run Script**: Access via `File > Scripts > [Your Script Name]`

---

## 📋 Template Categories Overview

### 🗂️ Layer Management
**Perfect for organizing chaotic project timelines**

- **Organize & Color Code Layers**: Automatically categorizes layers by type and applies color coding
- **Batch Rename Layers**: Rename multiple layers with consistent naming patterns

**Use Cases:**
- Clean up messy client projects
- Standardize naming conventions across team projects
- Quickly identify layer types in complex compositions

### 📝 Text Animation
**Create engaging text sequences without keyframing**

- **Animated Text Sequence**: Generate multiple text layers with staggered animations
- **Lower Third Generator**: Create professional broadcast-style graphics

**Use Cases:**
- Title sequences for videos
- Social media content with multiple text elements
- Broadcast graphics and lower thirds
- YouTube intro animations

### ⚡ Effects & Animation
**Apply complex animations with a single click**

- **Expression Applier**: Add wiggle, bounce, and other procedural animations
- **Fade In/Out Animation**: Create smooth transitions for layer entrances/exits

**Use Cases:**
- Add life to static graphics
- Create organic motion for logos
- Smooth transitions between scenes
- Automated entrance/exit animations

### 🎬 Composition Tools
**Streamline composition creation workflows**

- **Batch Composition Creator**: Generate multiple comps with different specs

**Use Cases:**
- Multi-format content delivery (HD, 4K, social formats)
- Template-based project setup
- Rapid prototyping with different aspect ratios

### ⬇️ Render Automation
**Eliminate manual render queue setup**

- **Multi-Format Render Setup**: Configure render queue for multiple output formats

**Use Cases:**
- Deliver client projects in multiple formats
- Social media content in various specs
- Archive projects with different quality settings

### ⚙️ Workflow Optimization
**Keep projects clean and organized**

- **Project Cleanup**: Organize assets into folders and remove unused items

**Use Cases:**
- Prepare projects for team handoff
- Archive projects efficiently
- Maintain clean project structure

---

## 🔧 Advanced Workflow Building

### Visual Workflow Components

The app includes advanced components for building complex automation:

#### 🎯 Triggers
- **When Composition Selected**: Start automation when user selects a comp
- **When Layer(s) Selected**: Trigger on layer selection
- **When Property Selected**: Activate on property selection

#### ➕ Actions
- **Create Layer**: Generate new layers of specified types
- **Apply Effect**: Add effects to selected layers
- **Set Keyframe**: Create keyframes automatically
- **Duplicate Layer**: Copy layers with custom settings
- **Render Composition**: Add to render queue

#### ❓ Conditions
- **If Layer Type Is**: Conditional logic based on layer types
- **If Layer Count**: Execute based on number of layers
- **If Property Exists**: Check for specific properties

### Building Complex Workflows

1. **Start with a Trigger**: Drag a trigger component to the canvas
2. **Add Conditions**: Use conditional components for logic branching
3. **Chain Actions**: Connect multiple actions in sequence
4. **Test Logic**: Use the code preview to verify workflow logic

---

## 💡 Pro Tips & Best Practices

### Script Optimization
- **Always wrap scripts in undo groups** for single-step undo
- **Add progress indicators** for long-running operations
- **Validate inputs** before executing automation
- **Use meaningful names** for generated elements

### Workflow Efficiency
- **Save frequently used workflows** as custom templates
- **Combine multiple templates** for complex automation
- **Test scripts on simple compositions** before using on client work
- **Keep backups** of important project files before running automation

### Common Use Cases by Profession

#### **Motion Graphics Designers**
- Batch text animation for title sequences
- Consistent color coding across projects
- Automated lower third generation
- Expression application for organic motion

#### **Video Editors**
- Project cleanup and organization
- Multi-format rendering for deliverables
- Batch composition creation for different platforms
- Fade transition automation

#### **Content Creators**
- Social media format templates
- Automated text sequences for engagement
- Quick project setup workflows
- Consistent branding element placement

#### **Production Studios**
- Standardized project organization
- Team workflow templates
- Batch processing for client deliverables
- Quality control automation

---

## 🔬 Code Generation Deep Dive

### How the Generator Works

1. **Template Selection**: Choose pre-built automation templates
2. **Parameter Customization**: Modify template parameters via UI
3. **Code Compilation**: Generate ExtendScript using template engine
4. **Optimization**: Add error handling and performance optimizations
5. **Export**: Package as ready-to-use .jsx file

### Generated Code Structure

All generated scripts follow this structure:

```javascript
// Script header with description and usage info
app.beginUndoGroup("Script Name");

try {
    // Input validation
    if (!validateInputs()) {
        return;
    }
    
    // Main automation logic
    executeAutomation();
    
    // Success feedback
    alert("Automation completed successfully!");
    
} catch (error) {
    // Error handling
    alert("Error: " + error.message);
} finally {
    // Always clean up
    app.endUndoGroup();
}
```

### Customization Options

- **Parameter Types**: Text, numbers, checkboxes, dropdowns, color pickers
- **Validation Rules**: Min/max values, required fields, format checking
- **Code Templates**: Reusable code blocks for common operations
- **Error Handling**: Automatic error catching and user feedback

---

## 🚨 Troubleshooting

### Common Issues & Solutions

#### Script Won't Run
- **Check Script Access**: Ensure "Allow Scripts to Write Files" is enabled
- **Verify Installation**: Confirm script is in correct Scripts folder
- **Restart After Effects**: Required after adding new scripts

#### Generated Code Errors
- **Missing Selection**: Many scripts require active composition or selected layers
- **Invalid Parameters**: Check for empty required fields or invalid values
- **Version Compatibility**: Ensure script is compatible with your AE version

#### Performance Issues
- **Large Compositions**: Scripts may run slowly on complex projects
- **Memory Limitations**: Close other applications for memory-intensive operations
- **Network Drives**: Run faster when project files are on local drives

### Getting Help

1. **Code Preview**: Check the live code preview for syntax issues
2. **Parameter Validation**: Ensure all required parameters are filled
3. **Test Environment**: Try scripts on simple test compositions first
4. **Error Messages**: Read error dialogs carefully for specific issues

---

## 🎯 Real-World Examples

### Example 1: Social Media Content Pipeline

**Goal**: Create Instagram posts with consistent branding

**Workflow**:
1. Use "Batch Composition Creator" → Create square 1080x1080 comps
2. Add "Lower Third Generator" → Brand messaging overlay
3. Apply "Animated Text Sequence" → Engaging text reveals
4. Use "Multi-Format Render Setup" → Export for Instagram

### Example 2: Client Project Cleanup

**Goal**: Organize received project files from client

**Workflow**:
1. Run "Project Cleanup" → Organize assets into folders
2. Use "Organize & Color Code Layers" → Categorize layer types
3. Apply "Batch Rename Layers" → Consistent naming convention
4. Save cleaned project for team collaboration

### Example 3: Title Sequence Automation

**Goal**: Create consistent title animations across episode series

**Workflow**:
1. Design "Animated Text Sequence" template with show branding
2. Customize "Expression Applier" for organic motion elements
3. Set up "Fade In/Out Animation" for smooth transitions
4. Create reusable template for future episodes

---

## 🔮 Advanced Features Coming Soon

- **Custom Template Creation**: Build your own automation templates
- **Workflow Sharing**: Share workflows with team members
- **Plugin Integration**: Direct integration with popular AE plugins
- **Batch Processing**: Run multiple scripts in sequence
- **Cloud Sync**: Save workflows across devices

---

## 📞 Support & Resources

- **Online Documentation**: Comprehensive guides and tutorials
- **Community Forum**: Share workflows and get help
- **Video Tutorials**: Step-by-step walkthroughs
- **Template Library**: Growing collection of user-contributed templates

Transform your After Effects workflow from tedious manual work to intelligent automation. Start building your first script today!

---

*Built with ❤️ for the After Effects community*