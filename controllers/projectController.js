const projects = require("../data/storage")

// Get all projects
exports.getProjects = (req, res) => {
    res.json(projects)
}

// Get single project
exports.getProjectById = (req, res) => {
    const id = parseInt(req.params.id)
    const project = projects.find(p => p.id === id)

    if (!project) {
        return res.status(404).json({ message: "Project not found" })
    }

    res.json(project)
}

// Create project
exports.createProject = (req, res) => {
    const { name, description, status, deadline } = req.body

    const newProject = {
        id: projects.length + 1,
        name,
        description,
        status,
        deadline
    }

    projects.push(newProject)

    res.status(201).json(newProject)
}

// Update project
exports.updateProject = (req, res) => {
    const id = parseInt(req.params.id)

    const project = projects.find(p => p.id === id)

    if (!project) {
        return res.status(404).json({ message: "Project not found" })
    }

    const { name, description, status, deadline } = req.body

    project.name = name || project.name
    project.description = description || project.description
    project.status = status || project.status
    project.deadline = deadline || project.deadline

    res.json(project)
}

// Delete project
exports.deleteProject = (req, res) => {
    const id = parseInt(req.params.id)

    const index = projects.findIndex(p => p.id === id)

    if (index === -1) {
        return res.status(404).json({ message: "Project not found" })
    }

    const deleted = projects.splice(index, 1)

    res.json({ message: "Project deleted", deleted })
}