'use client';

import {
  AccountCircleOutlined,
  Logout,
  Menu as MenuIcon,
  ArrowDropDown,
  Info,
  Business,
  PeopleAlt,
  Add,
  Assignment,
} from '@mui/icons-material';
import {
  Box,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  IconButton,
  Drawer,
  CircularProgress,
  Popover,
  Typography,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  Alert,
} from '@mui/material';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGlobalProvider } from '@/providers/GlobalProvider';
import { useRecruiterProvider } from '@/providers/recruiter/RecruiterProvider';
import {
  useCreateCompany,
  useSwitchCompany,
} from '@/services/recruiter/company';
import LabeledInput from '@/components/LabeledInput';
import { validateEmail } from '@/utils/helpers';
import Dialog from '@/components/Dialog';
import { useSignOut } from '@/services/session';
import { useSwitchAgency } from '@/services/recruiter/agency';

export default function HomeMenu() {
  const {
    session: { setUser, setForRole },
  } = useGlobalProvider();
  const {
    entity: { query: entityQuery, data: entity },
    agency: { query: agencyQuery, data: agencies },
    company: { query: companyQuery, data: companies },
  } = useRecruiterProvider();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const isTablet = useMediaQuery(theme.breakpoints.between('sm', 'md'));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileMenuRef, setProfileMenuRef] = useState(null);
  const [agencyMenuRef, setAgencyMenuRef] = useState(null);
  const [inviteMemberDialogOpen, setInviteMemberDialogOpen] = useState(false);
  const [companyMenuRef, setCompanyMenuRef] = useState(null);
  const [newCompanyDialogOpen, setNewCompanyDialogOpen] = useState(false);
  const router = useRouter();

  const switchAgency = useSwitchAgency();
  const switchCompany = useSwitchCompany();
  const createCompany = useCreateCompany();
  const signOut = useSignOut();

  const smallScreen = isTablet || isMobile;

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const agencyList = useMemo(() => {
    if (!agencies?.length) return [];
    return agencies || [];
  }, [agencies]);

  const agencyMenu = (
    <Popover
      anchorEl={agencyMenuRef}
      open={!!agencyMenuRef}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      // transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      onClose={() => setAgencyMenuRef(null)}
    >
      {agencyQuery.status === 'pending' && (
        <ListItem
          disablePadding
          sx={{
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <ListItemButton
            disabled
            sx={{
              py: 1.2,
              borderRadius: '8px',
              backgroundColor: 'transparent',
              justifyContent: 'center',
            }}
          >
            <CircularProgress size={20} />
          </ListItemButton>
        </ListItem>
      )}
      {/* Agency selection content */}
      {agencyList.map((agency) => (
        <ListItem
          key={agency.id}
          disablePadding
          sx={{
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <ListItemButton
            disabled={
              !entity ||
              entityQuery.status === 'pending' ||
              agency.id === entity.agency.id
            }
            sx={{
              py: 1.2,
              borderRadius: '8px',
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: 'grey.100',
              },
            }}
            onClick={() => {
              if (smallScreen) handleDrawerToggle();
              setAgencyMenuRef(null);
              switchAgency.mutateAsync(agency.id);
              // router.replace(`/recruiter/home?agency=${agency.id}`);
            }}
          >
            <ListItemText
              primary={agency.profile?.name ?? 'Unnamed Agency'}
              primaryTypographyProps={{
                fontWeight: 500,
                fontSize: '0.875rem',
                color: 'text.primary',
              }}
            />
          </ListItemButton>
        </ListItem>
      ))}
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={() => {
            if (smallScreen) handleDrawerToggle();
            setAgencyMenuRef(null);
            setInviteMemberDialogOpen(true);
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            <Add
              fontSize='small'
              sx={{
                color: 'text.secondary',
              }}
            />
          </ListItemIcon>
          <ListItemText
            primary='Invite Member'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.85rem',
              color: 'text.secondary',
              fontStyle: 'italic',
            }}
          />
        </ListItemButton>
      </ListItem>
    </Popover>
  );

  const companyList = useMemo(() => {
    if (!companies?.length) return [];
    return companies || [];
  }, [companies]);

  const companyMenu = (
    <Popover
      anchorEl={companyMenuRef}
      open={!!companyMenuRef}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
      // transformOrigin={{ vertical: 'top', horizontal: 'left' }}
      onClose={() => setCompanyMenuRef(null)}
    >
      {companyQuery.status === 'pending' && (
        <ListItem
          disablePadding
          sx={{
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <ListItemButton
            disabled
            sx={{
              py: 1.2,
              borderRadius: '8px',
              backgroundColor: 'transparent',
              justifyContent: 'center',
            }}
          >
            <CircularProgress size={20} />
          </ListItemButton>
        </ListItem>
      )}
      {/* Company selection content */}
      {companyList.map((company) => (
        <ListItem
          key={company.id}
          disablePadding
          sx={{
            borderRadius: '8px',
            overflow: 'hidden',
          }}
        >
          <ListItemButton
            disabled={
              !entity ||
              entityQuery.status === 'pending' ||
              company.id === entity.company.id
            }
            sx={{
              py: 1.2,
              borderRadius: '8px',
              backgroundColor: 'transparent',
              '&:hover': {
                backgroundColor: 'grey.100',
              },
            }}
            onClick={() => {
              if (smallScreen) handleDrawerToggle();
              setCompanyMenuRef(null);
              switchCompany.mutateAsync(company.id);
              // router.replace(`/recruiter/home?company=${company.id}`);
            }}
          >
            <ListItemText
              primary={company.profile?.name ?? 'Unnamed Company'}
              primaryTypographyProps={{
                fontWeight: 500,
                fontSize: '0.875rem',
                color: 'text.primary',
              }}
            />
          </ListItemButton>
        </ListItem>
      ))}
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={() => {
            if (smallScreen) handleDrawerToggle();
            setCompanyMenuRef(null);
            setNewCompanyDialogOpen(true);
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            <Add
              fontSize='small'
              sx={{
                color: 'text.secondary',
              }}
            />
          </ListItemIcon>
          <ListItemText
            primary='New Company'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.85rem',
              color: 'text.secondary',
              fontStyle: 'italic',
            }}
          />
        </ListItemButton>
      </ListItem>
    </Popover>
  );

  const accountNavigations = (
    <>
      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/recruiter/profile'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Info
                fontSize='small'
                sx={{
                  width: { xs: undefined, sm: 16 },
                  height: { xs: undefined, sm: 16 },
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Profile'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: { xs: '0.875rem', sm: '0.8rem' },
              color: 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/recruiter/profile/agency'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Business
                fontSize='small'
                sx={{
                  width: { xs: undefined, sm: 16 },
                  height: { xs: undefined, sm: 16 },
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Agency Info'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: { xs: '0.875rem', sm: '0.8rem' },
              color: 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          borderRadius: '8px',
          overflow: 'hidden',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/recruiter/profile/company'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={
            smallScreen
              ? () => {
                  handleDrawerToggle();
                  setProfileMenuRef(null);
                }
              : undefined
          }
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Business
                fontSize='small'
                sx={{
                  width: { xs: undefined, sm: 16 },
                  height: { xs: undefined, sm: 16 },
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Company Info'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: { xs: '0.875rem', sm: '0.8rem' },
              color: 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>
    </>
  );

  const navigationContent = (
    <Box
      sx={{
        display: 'flex',

        flexDirection: { xs: 'column', sm: 'row' },
      }}
    >
      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          border: '1px solid',
          borderColor: 'grey.300',
          flexBasis: 'content',
          borderWidth: {
            xs: 1,
            sm: 0,
          },
          overflow: 'hidden',
          position: {
            xs: 'absolute',
            sm: 'static',
          },
          bottom: {
            xs: '115px',
            sm: 'auto',
          },
          right: {
            xs: 0,
            sm: 'auto',
          },
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          // LinkComponent={Link}
          // href='/recruiter/companies'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          // onClick={smallScreen ? handleDrawerToggle : undefined}
          onClick={(e) => {
            setAgencyMenuRef((v) => (v ? null : e.currentTarget));
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Business
                fontSize='small'
                sx={{
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary={entity?.agency?.profile?.name || 'Select Agency'}
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: 'text.primary',
              // minWidth: '120px',
              maxWidth: '120px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              noWrap: true,
            }}
          />
          <ArrowDropDown
            sx={{
              color: 'text.secondary',
              transform: !!agencyMenuRef ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease-in-out',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
          flexBasis: 'content',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/recruiter/talents'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={smallScreen ? handleDrawerToggle : undefined}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <PeopleAlt
                fontSize='small'
                sx={{
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Talents'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
          flexBasis: 'content',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          LinkComponent={Link}
          href='/recruiter/assessment'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={smallScreen ? handleDrawerToggle : undefined}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Assignment
                fontSize='small'
                sx={{
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Assessments'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: 'text.primary',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          border: '1px solid',
          borderColor: 'grey.300',
          flexBasis: 'content',
          borderWidth: {
            xs: 1,
            sm: 0,
          },
          overflow: 'hidden',
          position: {
            xs: 'absolute',
            sm: 'static',
          },
          bottom: {
            xs: '60px',
            sm: 'auto',
          },
          right: {
            xs: 0,
            sm: 'auto',
          },
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          // LinkComponent={Link}
          // href='/recruiter/companies'
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          // onClick={smallScreen ? handleDrawerToggle : undefined}
          onClick={(e) => {
            setCompanyMenuRef((v) => (v ? null : e.currentTarget));
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <Business
                fontSize='small'
                sx={{
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary={entity?.company?.profile?.name || 'Select Company'}
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: 'text.primary',
              // minWidth: '120px',
              maxWidth: '120px',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              noWrap: true,
            }}
          />
          <ArrowDropDown
            sx={{
              color: 'text.secondary',
              transform: !!companyMenuRef ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease-in-out',
            }}
          />
        </ListItemButton>
      </ListItem>

      <ListItem
        disablePadding
        sx={{
          mb: 1,
          borderRadius: '8px',
          overflow: 'hidden',
          // order: { xs: 0, sm: 1 },
          display: { xs: 'none', sm: 'block' },
          flexBasis: 'content',
        }}
      >
        <ListItemButton
          disabled={!entity || entityQuery.status === 'pending'}
          // LinkComponent={Link}
          // href='/talent/profile'
          // onClick={null}
          sx={{
            py: 1.2,
            borderRadius: '8px',
            backgroundColor: 'transparent',
            '&:hover': {
              backgroundColor: 'grey.100',
            },
          }}
          onClick={(e) => {
            setProfileMenuRef((v) => (v ? null : e.currentTarget));
          }}
        >
          <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
            {entityQuery.status === 'pending' ? (
              <CircularProgress size={20} />
            ) : (
              <AccountCircleOutlined
                fontSize='small'
                sx={{
                  color: 'text.secondary',
                }}
              />
            )}
          </ListItemIcon>
          <ListItemText
            primary='Account'
            primaryTypographyProps={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: 'text.primary',
              // minWidth: '100px',
            }}
          />
          <ArrowDropDown
            sx={{
              color: 'text.secondary',
              transform: !!profileMenuRef ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s ease-in-out',
            }}
          />
        </ListItemButton>
      </ListItem>
    </Box>
  );

  const logOutButton = (
    <ListItem
      disablePadding
      sx={{
        borderRadius: '8px',
        overflow: 'hidden',
        position: { xs: 'absolute', sm: 'static' },
        bottom: { xs: 20, sm: 'auto' },
        // width: {xs: 'calc(100% - 32px)', sm: 'auto'},
        right: { xs: 0, sm: 'auto' },
      }}
    >
      <ListItemButton
        disabled={!entity || entityQuery.status === 'pending'}
        sx={{
          borderRadius: '8px',
          backgroundColor: 'transparent',
        }}
        onClick={async () => {
          if (smallScreen) handleDrawerToggle();
          setProfileMenuRef(null);
          await signOut.mutateAsync();
          setUser(null);
          setForRole(null);

          router.replace('/');
        }}
      >
        <ListItemIcon sx={{ minWidth: { xs: 40, sm: 25 } }}>
          {entityQuery.status === 'pending' ? (
            <CircularProgress size={15} />
          ) : (
            <Logout
              fontSize='small'
              sx={{
                width: 16,
                height: 16,
                color: 'error.main',
              }}
            />
          )}
        </ListItemIcon>
        <ListItemText
          primary='Log Out'
          primaryTypographyProps={{
            fontWeight: 600,
            fontSize: '0.8rem',
            color: 'error.main',
          }}
        />
      </ListItemButton>
    </ListItem>
  );

  const inviteMemberDialog = (
    <Dialog
      id='invite-member-dialog'
      fullWidth
      maxWidth='sm'
      open={inviteMemberDialogOpen}
      onClose={() => setInviteMemberDialogOpen(false)}
    >
      <DialogTitle>Invite Member</DialogTitle>
      <DialogContent>Coming soon...</DialogContent>
    </Dialog>
  );

  const newCompanyDialog = (
    <Dialog
      id='new-company-dialog'
      fullWidth
      maxWidth='sm'
      open={newCompanyDialogOpen}
      onClose={() => setNewCompanyDialogOpen(false)}
    >
      <DialogTitle>Create New Company</DialogTitle>
      <DialogContent>
        <CreateCompanyForm
          onSubmit={async (data) => {
            console.log('Create company with data:', data);
            await createCompany.mutateAsync(data);
            setNewCompanyDialogOpen(false);
          }}
        />
      </DialogContent>
      <Alert severity='info' sx={{ mt: 2 }}>
        After creating a new company, you might need to switch to it using the
        company selector in the menu.
        <br />
        <Typography variant='body2' sx={{ mt: 1, fontSize: '1rem' }}>
          You can update the company details later from your profile page.
        </Typography>
      </Alert>
    </Dialog>
  );

  // For mobile view
  if (smallScreen) {
    return (
      <>
        <IconButton
          color='inherit'
          aria-label='open drawer'
          edge='start'
          onClick={handleDrawerToggle}
        >
          <MenuIcon />
        </IconButton>
        <Drawer
          variant='temporary'
          anchor='right'
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            display: { xs: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: 200 },
          }}
        >
          <Box
            sx={{
              height: '100%',
              display: 'flex',
              flexDirection: 'column',
              px: 2,
            }}
          >
            <Box sx={{ height: 54 }} />
            {accountNavigations}
            {navigationContent}
            {logOutButton}
          </Box>
        </Drawer>
        {agencyMenu}
        {inviteMemberDialog}
        {companyMenu}
        {newCompanyDialog}
      </>
    );
  }

  // For desktop/tablet view
  return (
    <Box
      sx={{
        position: 'relative',
      }}
    >
      {navigationContent}
      {agencyMenu}
      {companyMenu}

      <Popover
        anchorEl={profileMenuRef}
        open={!!profileMenuRef}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
        // transformOrigin={{ vertical: 'top', horizontal: 'left' }}
        onClose={() => setProfileMenuRef(null)}
      >
        {accountNavigations}
        {logOutButton}
      </Popover>

      {inviteMemberDialog}
      {newCompanyDialog}
    </Box>
  );
}

function CreateCompanyForm({ onSubmit }) {
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
  });
  const [errors, setErrors] = useState({});

  const validation = () => {
    const newErrors = {};
    if (!form.name.trim()) {
      newErrors.name = 'Company name is required';
    }
    if (!form.email.trim()) {
      newErrors.email = 'Company email is required';
    } else if (!validateEmail(form.email.trim())) {
      newErrors.email = 'Invalid email format';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validation()) {
      setSubmitting(true);
      await onSubmit(form);
      setSubmitting(false);
    }
  };

  return (
    <>
      <LabeledInput label='Company Name' required>
        <TextField
          id='name'
          name='name'
          fullWidth
          size='small'
          placeholder='Enter your Company Name'
          value={form.name}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, name: e.target.value }));
            setErrors((prev) => ({ ...prev, name: undefined }));
          }}
          error={Boolean(errors.name)}
          helperText={errors.name}
        />
      </LabeledInput>
      <LabeledInput label='Company Email' required>
        <TextField
          id='email'
          name='email'
          fullWidth
          size='small'
          type='email'
          placeholder='Enter your Company Email'
          value={form.email}
          onChange={(e) => {
            setForm((prev) => ({ ...prev, email: e.target.value }));
            setErrors((prev) => ({ ...prev, email: undefined }));
          }}
          error={Boolean(errors.email)}
          helperText={errors.email}
        />
      </LabeledInput>
      <Box
        sx={{
          mt: 4,
          textAlign: 'right',
        }}
      >
        <Button
          disabled={submitting}
          startIcon={submitting ? <CircularProgress size={20} /> : undefined}
          variant='contained'
          onClick={handleSubmit}
        >
          Create Company
        </Button>
      </Box>
    </>
  );
}
