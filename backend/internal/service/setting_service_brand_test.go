package service

import (
	"context"
	"testing"

	"github.com/Wei-Shaw/sub2api/internal/config"
	"github.com/stretchr/testify/require"
)

type emptyBrandSettingRepo struct {
	*mockSettingRepo
}

func (r *emptyBrandSettingRepo) GetValue(ctx context.Context, key string) (string, error) {
	value, err := r.mockSettingRepo.GetValue(ctx, key)
	if err != nil || value != "" {
		return value, err
	}
	return "", ErrSettingNotFound
}

func TestSettingServiceUsesJoyceeBrandFallback(t *testing.T) {
	repo := newMockSettingRepo()
	service := NewSettingService(repo, &config.Config{})

	require.Equal(t, "Joycee AI", service.GetSiteName(context.Background()))
}

func TestSettingServiceInitializesJoyceeBrandDefaults(t *testing.T) {
	repo := &emptyBrandSettingRepo{mockSettingRepo: newMockSettingRepo()}
	service := NewSettingService(repo, &config.Config{})

	require.NoError(t, service.InitializeDefaultSettings(context.Background()))
	require.Equal(t, "Joycee AI", repo.data[SettingKeySiteName])
	require.Equal(t, "Leading models, one reliable gateway.", repo.data[SettingKeySiteSubtitle])
	require.Equal(t, "https://joycee.xyz", repo.data[SettingKeyAPIBaseURL])
}
