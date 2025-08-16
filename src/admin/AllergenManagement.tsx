import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Chip,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Autocomplete,
  Switch,
  FormControlLabel,
  Alert,
  Snackbar,
  Fab,
  Tooltip,
  InputAdornment
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  Save as SaveIcon,
  Cancel as CancelIcon,
  Warning as WarningIcon,
  CheckCircle as CheckCircleIcon
} from '@mui/icons-material';

interface Allergen {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  examples: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

interface Product {
  id: string;
  name: string;
  category: string;
}

interface ProductAllergenLink {
  id: string;
  productId: string;
  allergenId: string;
  productName: string;
  allergenName: string;
  isRequired: boolean;
  notes: string;
}

const AllergenManagement: React.FC = () => {
  const [allergens, setAllergens] = useState<Allergen[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [productAllergenLinks, setProductAllergenLinks] = useState<ProductAllergenLink[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedTab, setSelectedTab] = useState(0);
  
  // Dialog states
  const [openAllergenDialog, setOpenAllergenDialog] = useState(false);
  const [openLinkDialog, setOpenLinkDialog] = useState(false);
  const [editingAllergen, setEditingAllergen] = useState<Allergen | null>(null);
  const [editingLink, setEditingLink] = useState<ProductAllergenLink | null>(null);
  
  // Form states
  const [allergenForm, setAllergenForm] = useState({
    name: '',
    description: '',
    category: '',
    icon: '',
    examples: [''],
    isActive: true
  });
  
  const [linkForm, setLinkForm] = useState({
    productId: '',
    allergenId: '',
    isRequired: true,
    notes: ''
  });
  
  // Notification states
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: '',
    severity: 'success' as 'success' | 'error' | 'warning' | 'info'
  });

  const categories = [
    'Getreide',
    'Nüsse & Samen',
    'Milchprodukte',
    'Meeresfrüchte',
    'Tierische Produkte',
    'Hülsenfrüchte',
    'Gemüse',
    'Gewürze',
    'Zusatzstoffe'
  ];

  // Sample data initialization
  useEffect(() => {
    // Initialize with sample data
    const sampleAllergens: Allergen[] = [
      {
        id: '1',
        name: 'Glutenhaltiges Getreide',
        description: 'Protein in Weizen, Roggen, Gerste, Hafer, Dinkel, Kamut',
        category: 'Getreide',
        icon: '🌾',
        examples: ['Brot', 'Nudeln', 'Bier', 'Kekse', 'Pizzateig'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      },
      {
        id: '2',
        name: 'Milch/Laktose',
        description: 'Milch und daraus hergestellte Erzeugnisse',
        category: 'Milchprodukte',
        icon: '🥛',
        examples: ['Käse', 'Butter', 'Sahne', 'Joghurt', 'Molkenpulver'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      },
      {
        id: '3',
        name: 'Eier',
        description: 'Hühnereier und daraus hergestellte Erzeugnisse',
        category: 'Tierische Produkte',
        icon: '🥚',
        examples: ['Mayonnaise', 'Nudeln', 'Kuchen', 'Eiweißpulver'],
        isActive: true,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01'
      }
    ];

    const sampleProducts: Product[] = [
      { id: '1', name: 'Pizza Margherita', category: 'Pizza' },
      { id: '2', name: 'Pizza Funghi', category: 'Pizza' },
      { id: '3', name: 'Pizza Salami', category: 'Pizza' }
    ];

    const sampleLinks: ProductAllergenLink[] = [
      {
        id: '1',
        productId: '1',
        allergenId: '1',
        productName: 'Pizza Margherita',
        allergenName: 'Glutenhaltiges Getreide',
        isRequired: true,
        notes: 'Im Pizzateig enthalten'
      },
      {
        id: '2',
        productId: '1',
        allergenId: '2',
        productName: 'Pizza Margherita',
        allergenName: 'Milch/Laktose',
        isRequired: true,
        notes: 'Mozzarella-Käse'
      }
    ];

    setAllergens(sampleAllergens);
    setProducts(sampleProducts);
    setProductAllergenLinks(sampleLinks);
  }, []);

  // Filter functions
  const filteredAllergens = allergens.filter(allergen => {
    const matchesSearch = allergen.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         allergen.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || allergen.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const filteredLinks = productAllergenLinks.filter(link =>
    link.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    link.allergenName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // CRUD Operations for Allergens
  const handleSaveAllergen = () => {
    if (!allergenForm.name || !allergenForm.description || !allergenForm.category) {
      setSnackbar({
        open: true,
        message: 'Bitte füllen Sie alle Pflichtfelder aus',
        severity: 'error'
      });
      return;
    }

    const now = new Date().toISOString();
    
    if (editingAllergen) {
      // Update existing allergen
      setAllergens(prev => prev.map(allergen =>
        allergen.id === editingAllergen.id
          ? { ...allergen, ...allergenForm, updatedAt: now }
          : allergen
      ));
      setSnackbar({
        open: true,
        message: 'Allergen erfolgreich aktualisiert',
        severity: 'success'
      });
    } else {
      // Create new allergen
      const newAllergen: Allergen = {
        id: Date.now().toString(),
        ...allergenForm,
        createdAt: now,
        updatedAt: now
      };
      setAllergens(prev => [...prev, newAllergen]);
      setSnackbar({
        open: true,
        message: 'Allergen erfolgreich erstellt',
        severity: 'success'
      });
    }

    handleCloseAllergenDialog();
  };

  const handleEditAllergen = (allergen: Allergen) => {
    setEditingAllergen(allergen);
    setAllergenForm({
      name: allergen.name,
      description: allergen.description,
      category: allergen.category,
      icon: allergen.icon,
      examples: allergen.examples,
      isActive: allergen.isActive
    });
    setOpenAllergenDialog(true);
  };

  const handleDeleteAllergen = (id: string) => {
    if (window.confirm('Sind Sie sicher, dass Sie dieses Allergen löschen möchten?')) {
      setAllergens(prev => prev.filter(allergen => allergen.id !== id));
      // Also remove related links
      setProductAllergenLinks(prev => prev.filter(link => link.allergenId !== id));
      setSnackbar({
        open: true,
        message: 'Allergen erfolgreich gelöscht',
        severity: 'success'
      });
    }
  };

  const handleCloseAllergenDialog = () => {
    setOpenAllergenDialog(false);
    setEditingAllergen(null);
    setAllergenForm({
      name: '',
      description: '',
      category: '',
      icon: '',
      examples: [''],
      isActive: true
    });
  };

  // CRUD Operations for Product-Allergen Links
  const handleSaveLink = () => {
    if (!linkForm.productId || !linkForm.allergenId) {
      setSnackbar({
        open: true,
        message: 'Bitte wählen Sie Produkt und Allergen aus',
        severity: 'error'
      });
      return;
    }

    const product = products.find(p => p.id === linkForm.productId);
    const allergen = allergens.find(a => a.id === linkForm.allergenId);

    if (!product || !allergen) return;

    if (editingLink) {
      // Update existing link
      setProductAllergenLinks(prev => prev.map(link =>
        link.id === editingLink.id
          ? {
              ...link,
              ...linkForm,
              productName: product.name,
              allergenName: allergen.name
            }
          : link
      ));
      setSnackbar({
        open: true,
        message: 'Verknüpfung erfolgreich aktualisiert',
        severity: 'success'
      });
    } else {
      // Create new link
      const newLink: ProductAllergenLink = {
        id: Date.now().toString(),
        ...linkForm,
        productName: product.name,
        allergenName: allergen.name
      };
      setProductAllergenLinks(prev => [...prev, newLink]);
      setSnackbar({
        open: true,
        message: 'Verknüpfung erfolgreich erstellt',
        severity: 'success'
      });
    }

    handleCloseLinkDialog();
  };

  const handleEditLink = (link: ProductAllergenLink) => {
    setEditingLink(link);
    setLinkForm({
      productId: link.productId,
      allergenId: link.allergenId,
      isRequired: link.isRequired,
      notes: link.notes
    });
    setOpenLinkDialog(true);
  };

  const handleDeleteLink = (id: string) => {
    if (window.confirm('Sind Sie sicher, dass Sie diese Verknüpfung löschen möchten?')) {
      setProductAllergenLinks(prev => prev.filter(link => link.id !== id));
      setSnackbar({
        open: true,
        message: 'Verknüpfung erfolgreich gelöscht',
        severity: 'success'
      });
    }
  };

  const handleCloseLinkDialog = () => {
    setOpenLinkDialog(false);
    setEditingLink(null);
    setLinkForm({
      productId: '',
      allergenId: '',
      isRequired: true,
      notes: ''
    });
  };

  const handleExampleChange = (index: number, value: string) => {
    const newExamples = [...allergenForm.examples];
    newExamples[index] = value;
    setAllergenForm(prev => ({ ...prev, examples: newExamples }));
  };

  const addExample = () => {
    setAllergenForm(prev => ({ ...prev, examples: [...prev.examples, ''] }));
  };

  const removeExample = (index: number) => {
    if (allergenForm.examples.length > 1) {
      const newExamples = allergenForm.examples.filter((_, i) => i !== index);
      setAllergenForm(prev => ({ ...prev, examples: newExamples }));
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Allergen-Verwaltung
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Verwalten Sie alle Allergene und deren Verknüpfungen mit Produkten
        </Typography>
      </Box>

      {/* Tab Navigation */}
      <Box sx={{ mb: 3 }}>
        <Button
          variant={selectedTab === 0 ? "contained" : "outlined"}
          onClick={() => setSelectedTab(0)}
          sx={{ mr: 2 }}
        >
          Allergene verwalten
        </Button>
        <Button
          variant={selectedTab === 1 ? "contained" : "outlined"}
          onClick={() => setSelectedTab(1)}
        >
          Produkt-Verknüpfungen
        </Button>
      </Box>

      {/* Search and Filter Bar */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Suchen..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            {selectedTab === 0 && (
              <Grid item xs={12} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Kategorie filtern</InputLabel>
                  <Select
                    value={filterCategory}
                    label="Kategorie filtern"
                    onChange={(e) => setFilterCategory(e.target.value)}
                  >
                    <MenuItem value="all">Alle Kategorien</MenuItem>
                    {categories.map(category => (
                      <MenuItem key={category} value={category}>
                        {category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
            )}
            <Grid item xs={12} md={2}>
              <Button
                fullWidth
                variant="contained"
                startIcon={<AddIcon />}
                onClick={() => selectedTab === 0 ? setOpenAllergenDialog(true) : setOpenLinkDialog(true)}
              >
                {selectedTab === 0 ? 'Allergen' : 'Verknüpfung'}
              </Button>
            </Grid>
          </Grid>
        </CardContent>
      </Card>

      {/* Content based on selected tab */}
      {selectedTab === 0 ? (
        // Allergens Table
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Allergene ({filteredAllergens.length})
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Icon</TableCell>
                    <TableCell>Name</TableCell>
                    <TableCell>Kategorie</TableCell>
                    <TableCell>Beschreibung</TableCell>
                    <TableCell>Beispiele</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Aktionen</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredAllergens.map((allergen) => (
                    <TableRow key={allergen.id}>
                      <TableCell>
                        <Typography variant="h6">{allergen.icon}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="subtitle2">{allergen.name}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={allergen.category} size="small" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ maxWidth: 200 }}>
                          {allergen.description}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {allergen.examples.slice(0, 3).map((example, index) => (
                            <Chip key={index} label={example} size="small" variant="outlined" />
                          ))}
                          {allergen.examples.length > 3 && (
                            <Chip label={`+${allergen.examples.length - 3}`} size="small" />
                          )}
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={allergen.isActive ? 'Aktiv' : 'Inaktiv'}
                          color={allergen.isActive ? 'success' : 'default'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Tooltip title="Bearbeiten">
                          <IconButton onClick={() => handleEditAllergen(allergen)}>
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Löschen">
                          <IconButton onClick={() => handleDeleteAllergen(allergen.id)} color="error">
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      ) : (
        // Product-Allergen Links Table
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Produkt-Allergen Verknüpfungen ({filteredLinks.length})
            </Typography>
            <TableContainer component={Paper}>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Produkt</TableCell>
                    <TableCell>Allergen</TableCell>
                    <TableCell>Erforderlich</TableCell>
                    <TableCell>Notizen</TableCell>
                    <TableCell>Aktionen</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredLinks.map((link) => (
                    <TableRow key={link.id}>
                      <TableCell>
                        <Typography variant="subtitle2">{link.productName}</Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{link.allergenName}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip
                          label={link.isRequired ? 'Ja' : 'Nein'}
                          color={link.isRequired ? 'error' : 'warning'}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" sx={{ maxWidth: 200 }}>
                          {link.notes || '-'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Tooltip title="Bearbeiten">
                          <IconButton onClick={() => handleEditLink(link)}>
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Löschen">
                          <IconButton onClick={() => handleDeleteLink(link.id)} color="error">
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      )}

      {/* Allergen Dialog */}
      <Dialog open={openAllergenDialog} onClose={handleCloseAllergenDialog} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingAllergen ? 'Allergen bearbeiten' : 'Neues Allergen erstellen'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Name *"
                value={allergenForm.name}
                onChange={(e) => setAllergenForm(prev => ({ ...prev, name: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12} md={3}>
              <FormControl fullWidth>
                <InputLabel>Kategorie *</InputLabel>
                <Select
                  value={allergenForm.category}
                  label="Kategorie *"
                  onChange={(e) => setAllergenForm(prev => ({ ...prev, category: e.target.value }))}
                >
                  {categories.map(category => (
                    <MenuItem key={category} value={category}>
                      {category}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={3}>
              <TextField
                fullWidth
                label="Icon (Emoji)"
                value={allergenForm.icon}
                onChange={(e) => setAllergenForm(prev => ({ ...prev, icon: e.target.value }))}
                placeholder="🌾"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Beschreibung *"
                multiline
                rows={3}
                value={allergenForm.description}
                onChange={(e) => setAllergenForm(prev => ({ ...prev, description: e.target.value }))}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="subtitle2" gutterBottom>
                Beispiele
              </Typography>
              {allergenForm.examples.map((example, index) => (
                <Box key={index} sx={{ display: 'flex', gap: 1, mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    value={example}
                    onChange={(e) => handleExampleChange(index, e.target.value)}
                    placeholder={`Beispiel ${index + 1}`}
                  />
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() => removeExample(index)}
                    disabled={allergenForm.examples.length === 1}
                  >
                    Entfernen
                  </Button>
                </Box>
              ))}
              <Button variant="outlined" size="small" onClick={addExample}>
                Beispiel hinzufügen
              </Button>
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={allergenForm.isActive}
                    onChange={(e) => setAllergenForm(prev => ({ ...prev, isActive: e.target.checked }))}
                  />
                }
                label="Aktiv"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseAllergenDialog} startIcon={<CancelIcon />}>
            Abbrechen
          </Button>
          <Button onClick={handleSaveAllergen} variant="contained" startIcon={<SaveIcon />}>
            Speichern
          </Button>
        </DialogActions>
      </Dialog>

      {/* Product-Allergen Link Dialog */}
      <Dialog open={openLinkDialog} onClose={handleCloseLinkDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingLink ? 'Verknüpfung bearbeiten' : 'Neue Verknüpfung erstellen'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <Autocomplete
                options={products}
                getOptionLabel={(option) => option.name}
                value={products.find(p => p.id === linkForm.productId) || null}
                onChange={(_, value) => setLinkForm(prev => ({ ...prev, productId: value?.id || '' }))}
                renderInput={(params) => (
                  <TextField {...params} label="Produkt auswählen *" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <Autocomplete
                options={allergens.filter(a => a.isActive)}
                getOptionLabel={(option) => `${option.icon} ${option.name}`}
                value={allergens.find(a => a.id === linkForm.allergenId) || null}
                onChange={(_, value) => setLinkForm(prev => ({ ...prev, allergenId: value?.id || '' }))}
                renderInput={(params) => (
                  <TextField {...params} label="Allergen auswählen *" fullWidth />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={linkForm.isRequired}
                    onChange={(e) => setLinkForm(prev => ({ ...prev, isRequired: e.target.checked }))}
                  />
                }
                label="Allergen ist zwingend erforderlich"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notizen"
                multiline
                rows={3}
                value={linkForm.notes}
                onChange={(e) => setLinkForm(prev => ({ ...prev, notes: e.target.value }))}
                placeholder="Zusätzliche Informationen..."
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseLinkDialog} startIcon={<CancelIcon />}>
            Abbrechen
          </Button>
          <Button onClick={handleSaveLink} variant="contained" startIcon={<SaveIcon />}>
            Speichern
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
      >
        <Alert
          onClose={() => setSnackbar(prev => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AllergenManagement;